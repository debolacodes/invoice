import React, { useCallback, useState } from 'react';
import { View, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { List, FAB, Searchbar, Text, Divider } from 'react-native-paper';
import { useRouter, useFocusEffect } from 'expo-router';
import { getInvoices } from '../../../services/invoiceService';

export default function InvoiceList() {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const router = useRouter();

    const fetchInvoices = async () => {
        setLoading(true);
        try {
            const data = await getInvoices();
            setInvoices(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchInvoices();
        }, [])
    );

    const onChangeSearch = query => setSearchQuery(query);

    const filteredInvoices = invoices.filter(invoice =>
        invoice.clientName?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderItem = ({ item }) => (
        <List.Item
            title={item.clientName}
            description={`Amount: $${item.amount} - Date: ${new Date(item.date).toLocaleDateString()}`}
            left={props => <List.Icon {...props} icon="file-document-outline" />}
            onPress={() => router.push(`/(tabs)/invoices/${item.id}`)}
            right={props => <List.Icon {...props} icon="chevron-right" />}
        />
    );

    return (
        <View style={styles.container}>
            <Searchbar
                placeholder="Search Client"
                onChangeText={onChangeSearch}
                value={searchQuery}
                style={styles.searchBar}
            />
            <FlatList
                data={filteredInvoices}
                keyExtractor={item => item.id}
                renderItem={renderItem}
                ItemSeparatorComponent={Divider}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={fetchInvoices} />
                }
                ListEmptyComponent={
                    !loading && <Text style={styles.emptyText}>No invoices found.</Text>
                }
            />
            <FAB
                style={styles.fab}
                icon="plus"
                onPress={() => router.push('/create-invoice')}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    searchBar: {
        margin: 10,
    },
    fab: {
        position: 'absolute',
        margin: 16,
        right: 0,
        bottom: 0,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
        color: 'gray'
    }
});
