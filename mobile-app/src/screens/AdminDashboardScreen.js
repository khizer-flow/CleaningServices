import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { getAllOrders, updateOrder } from '../services/api';

const AdminDashboardScreen = ({ navigation }) => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [cleanerInputs, setCleanerInputs] = useState({});

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const response = await getAllOrders();
            setOrders(response.data);
        } catch (err) {
            console.error(err);
            Alert.alert('Error', 'Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleChangeStatus = async (order) => {
        const steps = ['PENDING', 'COLLECTED', 'CLEANED', 'READY', 'DELIVERED'];
        const currentIndex = steps.indexOf(order.status);
        const nextStatus = steps[(currentIndex + 1) % steps.length];

        try {
            await updateOrder(order._id, { status: nextStatus });
            fetchOrders(); // Refresh list
            Alert.alert('Success', `Status updated to ${nextStatus}`);
        } catch (err) {
            console.error(err);
            Alert.alert('Error', 'Failed to update status');
        }
    };

    const handleAssignCleaner = async (orderId) => {
        const cleanerName = cleanerInputs[orderId];
        if (!cleanerName) return;

        try {
            await updateOrder(orderId, { assignedCleaner: cleanerName });
            fetchOrders();
            setCleanerInputs(prev => ({ ...prev, [orderId]: '' })); // Clear input
            Alert.alert('Success', `Cleaner assigned: ${cleanerName}`);
        } catch (err) {
            console.error(err);
            Alert.alert('Error', 'Failed to assign cleaner');
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.headerRow}>
                <Text style={styles.orderId}>ID: {item._id.substring(item._id.length - 6)}</Text>
                <Text style={[styles.status, { color: getStatusColor(item.status) }]}>{item.status}</Text>
            </View>
            <Text style={styles.detail}>Customer: {item.customerName}</Text>
            <Text style={styles.detail}>Service: {item.serviceType}</Text>
            {item.assignedCleaner ? (
                <Text style={styles.detail}>Cleaner: <Text style={{ fontWeight: 'bold' }}>{item.assignedCleaner}</Text></Text>
            ) : null}

            <View style={styles.actionRow}>
                <Button title="Change Status" onPress={() => handleChangeStatus(item)} />
            </View>

            <View style={styles.assignRow}>
                <TextInput
                    style={styles.input}
                    placeholder="Assign Cleaner"
                    value={cleanerInputs[item._id] || ''}
                    onChangeText={text => setCleanerInputs(prev => ({ ...prev, [item._id]: text }))}
                />
                <Button title="Save" onPress={() => handleAssignCleaner(item._id)} />
            </View>
        </View>
    );

    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return 'orange';
            case 'READY': return 'green';
            case 'DELIVERED': return 'gray';
            default: return '#007bff';
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Admin Dashboard</Text>
                <Button title="Logout" onPress={() => navigation.replace('Login')} color="red" />
            </View>

            {loading ? <ActivityIndicator size="large" color="#007bff" /> : (
                <FlatList
                    data={orders}
                    keyExtractor={item => item._id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.list}
                    refreshing={loading}
                    onRefresh={fetchOrders}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#fff',
        padding: 15,
        marginBottom: 15,
        borderRadius: 8,
        elevation: 2,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    orderId: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    status: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    detail: {
        fontSize: 14,
        marginBottom: 5,
        color: '#555',
    },
    actionRow: {
        marginTop: 10,
        marginBottom: 10,
    },
    assignRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 8,
        borderRadius: 5,
    }
});

export default AdminDashboardScreen;
