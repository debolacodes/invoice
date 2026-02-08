import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Title, HelperText, IconButton, Card, Text } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { addInvoice } from '../services/invoiceService';

export default function CreateInvoice() {
    const [clientName, setClientName] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // YYYY-MM-DD
    const [items, setItems] = useState([{ description: '', quantity: '1', price: '0' }]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const addItem = () => {
        setItems([...items, { description: '', quantity: '1', price: '0' }]);
    };

    const removeItem = (index) => {
        const newItems = items.filter((_, i) => i !== index);
        setItems(newItems);
    };

    const updateItem = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const calculateTotal = () => {
        return items.reduce((sum, item) => {
            return sum + (parseFloat(item.quantity) || 0) * (parseFloat(item.price) || 0);
        }, 0).toFixed(2);
    };

    const handleSave = async () => {
        if (!clientName) {
            Alert.alert('Error', 'Client Name is required');
            return;
        }

        setLoading(true);
        try {
            const totalAmount = calculateTotal();
            await addInvoice({
                clientName,
                date,
                items,
                amount: totalAmount,
                status: 'Unpaid' // Default status
            });
            Alert.alert('Success', 'Invoice created successfully');
            router.back();
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Title style={styles.title}>New Invoice</Title>

            <TextInput
                label="Client Name"
                value={clientName}
                onChangeText={setClientName}
                mode="outlined"
                style={styles.input}
            />

            <TextInput
                label="Date (YYYY-MM-DD)"
                value={date}
                onChangeText={setDate}
                mode="outlined"
                style={styles.input}
            />

            <View style={styles.itemsHeader}>
                <Title>Items</Title>
                <Button onPress={addItem} mode="text">Add Item</Button>
            </View>

            {items.map((item, index) => (
                <Card key={index} style={styles.itemCard}>
                    <Card.Content>
                        <View style={styles.itemRow}>
                            <TextInput
                                label="Description"
                                value={item.description}
                                onChangeText={(text) => updateItem(index, 'description', text)}
                                style={[styles.input, { flex: 2, marginRight: 5 }]}
                                mode="outlined"
                            />
                            <IconButton icon="delete" onPress={() => removeItem(index)} />
                        </View>

                        <View style={styles.itemRow}>
                            <TextInput
                                label="Qty"
                                value={item.quantity}
                                onChangeText={(text) => updateItem(index, 'quantity', text)}
                                keyboardType="numeric"
                                style={[styles.input, { flex: 1, marginRight: 5 }]}
                                mode="outlined"
                            />
                            <TextInput
                                label="Price"
                                value={item.price}
                                onChangeText={(text) => updateItem(index, 'price', text)}
                                keyboardType="numeric"
                                style={[styles.input, { flex: 1 }]}
                                mode="outlined"
                            />
                        </View>
                    </Card.Content>
                </Card>
            ))}

            <View style={styles.totalContainer}>
                <Title>Total: ${calculateTotal()}</Title>
            </View>

            <Button
                mode="contained"
                onPress={handleSave}
                loading={loading}
                style={styles.saveButton}
            >
                Save Invoice
            </Button>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#fff',
    },
    title: {
        marginBottom: 20,
        textAlign: 'center',
    },
    input: {
        marginBottom: 10,
        backgroundColor: '#fff',
    },
    itemsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 10,
    },
    itemCard: {
        marginBottom: 10,
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalContainer: {
        alignItems: 'flex-end',
        marginVertical: 20,
    },
    saveButton: {
        marginBottom: 40,
    }
});
