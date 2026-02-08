import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Card, Title, Paragraph, DataTable, Button, ActivityIndicator, Text } from 'react-native-paper';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getInvoice, deleteInvoice } from '../../../services/invoiceService';

export default function InvoiceDetails() {
    const { id } = useLocalSearchParams();
    const [invoice, setInvoice] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const fetchInvoice = async () => {
            try {
                const data = await getInvoice(id);
                setInvoice(data);
            } catch (error) {
                Alert.alert('Error', 'Could not fetch invoice details');
                router.back();
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchInvoice();
    }, [id]);

    const handleDelete = () => {
        Alert.alert(
            'Delete Invoice',
            'Are you sure you want to delete this invoice?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteInvoice(id);
                            router.back();
                        } catch (error) {
                            Alert.alert('Error', 'Could not delete invoice');
                        }
                    }
                },
            ]
        );
    };

    if (loading) {
        return <View style={styles.loading}><ActivityIndicator /></View>;
    }

    if (!invoice) return null;

    return (
        <ScrollView style={styles.container}>
            <Card style={styles.card}>
                <Card.Content>
                    <Title>Invoice #{invoice.id.slice(0, 6).toUpperCase()}</Title>
                    <Paragraph>Client: {invoice.clientName}</Paragraph>
                    <Paragraph>Date: {new Date(invoice.date).toLocaleDateString()}</Paragraph>
                    <Paragraph>Status: {invoice.status}</Paragraph>
                </Card.Content>
            </Card>

            <DataTable style={styles.table}>
                <DataTable.Header>
                    <DataTable.Title>Description</DataTable.Title>
                    <DataTable.Title numeric>Qty</DataTable.Title>
                    <DataTable.Title numeric>Price</DataTable.Title>
                    <DataTable.Title numeric>Total</DataTable.Title>
                </DataTable.Header>

                {invoice.items?.map((item, index) => (
                    <DataTable.Row key={index}>
                        <DataTable.Cell>{item.description}</DataTable.Cell>
                        <DataTable.Cell numeric>{item.quantity}</DataTable.Cell>
                        <DataTable.Cell numeric>${item.price}</DataTable.Cell>
                        <DataTable.Cell numeric>${(item.quantity * item.price).toFixed(2)}</DataTable.Cell>
                    </DataTable.Row>
                ))}

                <DataTable.Row>
                    <DataTable.Cell>Total</DataTable.Cell>
                    <DataTable.Cell numeric></DataTable.Cell>
                    <DataTable.Cell numeric></DataTable.Cell>
                    <DataTable.Cell numeric><Title>${invoice.amount}</Title></DataTable.Cell>
                </DataTable.Row>
            </DataTable>

            <Button
                mode="contained"
                icon="delete"
                onPress={handleDelete}
                style={styles.deleteButton}
                buttonColor="red"
            >
                Delete Invoice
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
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        marginBottom: 20,
    },
    table: {
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 4,
    },
    deleteButton: {
        marginTop: 20,
        marginBottom: 40,
    }
});
