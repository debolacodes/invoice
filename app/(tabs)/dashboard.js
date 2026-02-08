import React, { useCallback, useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Card, Text, Title, ActivityIndicator, Button } from 'react-native-paper';
import { useFocusEffect, useRouter } from 'expo-router';
import { getDashboardStats } from '../../services/invoiceService';

export default function Dashboard() {
    const [stats, setStats] = useState({ totalCount: 0, totalAmount: 0 });
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const fetchStats = async () => {
        setLoading(true);
        const data = await getDashboardStats();
        setStats(data);
        setLoading(false);
    };

    useFocusEffect(
        useCallback(() => {
            fetchStats();
        }, [])
    );

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchStats} />}
        >
            <Title style={styles.header}>Dashboard</Title>

            <View style={styles.statsContainer}>
                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="titleMedium">Total Invoices</Text>
                        <Title>{stats.totalCount}</Title>
                    </Card.Content>
                </Card>

                <Card style={styles.card}>
                    <Card.Content>
                        <Text variant="titleMedium">Total Amount</Text>
                        <Title>${stats.totalAmount.toFixed(2)}</Title>
                    </Card.Content>
                </Card>
            </View>

            <Button
                mode="contained"
                icon="plus"
                onPress={() => router.push('/create-invoice')}
                style={styles.addButton}
            >
                Create New Invoice
            </Button>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        marginBottom: 20,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    card: {
        width: '48%',
    },
    addButton: {
        marginTop: 10,
    }
});
