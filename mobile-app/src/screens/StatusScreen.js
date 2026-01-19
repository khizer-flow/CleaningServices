import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import api from '../services/api';

const StatusScreen = ({ route }) => {
    // If we navigated here after booking, we might have an orderId
    const initialOrderId = route.params?.orderId || '';

    const [orderId, setOrderId] = useState(initialOrderId); // For manual entry if needed, or derived
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Track previous status to trigger alert on change
    const previousStatusRef = useRef('');

    const fetchStatus = async (isPolling = false) => {
        if (!orderId) return;
        if (!isPolling) setLoading(true); // Don't show spinner on poll
        setError('');
        try {
            const response = await api.get(`/orders/${orderId}`);
            setOrder(response.data);

            // Notification Simulation
            const newStatus = response.data.status;
            if (previousStatusRef.current && previousStatusRef.current !== newStatus) {
                if (['READY', 'CLEANED'].includes(newStatus)) {
                    Alert.alert("Update", `Your order status is now ${newStatus}`);
                }
            }
            previousStatusRef.current = newStatus;

        } catch (err) {
            console.error(err);
            if (!isPolling) {
                setError('Order not found or invalid ID');
                setOrder(null);
            }
        } finally {
            if (!isPolling) setLoading(false);
        }
    };

    useEffect(() => {
        let interval;
        if (initialOrderId || orderId) {
            fetchStatus();
            // Poll every 5 seconds
            interval = setInterval(() => fetchStatus(true), 5000);
        }
        return () => clearInterval(interval);
    }, [orderId, initialOrderId]);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Check Your Order Status</Text>

            <Text style={styles.label}>Order ID:</Text>
            <View style={styles.searchContainer}>
                <TextInput
                    style={styles.input}
                    value={orderId}
                    onChangeText={setOrderId}
                    placeholder="Enter Order ID"
                />
                <Button title="Search" onPress={() => fetchStatus()} />
            </View>

            {loading && <ActivityIndicator size="large" color="#0000ff" />}

            {error ? <Text style={styles.error}>{error}</Text> : null}

            {order && (
                <View style={styles.resultContainer}>
                    <Text style={styles.resultText}>Status Timeline</Text>

                    {/* Visual Stepper */}
                    <View style={styles.timelineContainer}>
                        {['PENDING', 'COLLECTED', 'CLEANED', 'DELIVERED'].map((step, index) => {
                            let isActive = false;
                            const currentStatus = order.status;
                            const steps = ['PENDING', 'COLLECTED', 'CLEANED', 'DELIVERED']; // Order matters
                            const currentIndex = steps.indexOf(currentStatus);
                            const stepIndex = steps.indexOf(step);

                            if (stepIndex <= currentIndex) {
                                isActive = true;
                            }
                            // Special case: If cleaned, it's green. Delivered is gray if we follow user request strictly?
                            // User Request: "If status is 'CLEANED', the first 3 steps should be green (active), and 'DELIVERED' should be gray (inactive)."
                            // My logic checks index, so if status is CLEANED (index 2), then 0,1,2 are active. 3 (DELIVERED) is inactive. MATCHES. 

                            return (
                                <View key={step} style={styles.stepRow}>
                                    <View style={[styles.circle, isActive ? styles.activeCircle : styles.inactiveCircle]}>
                                        {isActive && <Text style={styles.checkmark}>✓</Text>}
                                    </View>
                                    <View style={styles.stepTextContainer}>
                                        <Text style={[styles.stepLabel, isActive ? styles.activeLabel : styles.inactiveLabel]}>
                                            {step}
                                        </Text>
                                        {step === currentStatus && <Text style={styles.currentIndicator}>(Current)</Text>}
                                    </View>
                                    {index < 3 && <View style={[styles.line, isActive && stepIndex < currentIndex ? styles.activeLine : styles.inactiveLine]} />}
                                </View>
                            );
                        })}
                    </View>

                    <View style={styles.divider} />

                    {order.assignedCleaner ? (
                        <Text style={styles.detailText}>Your Cleaner: <strong>{order.assignedCleaner}</strong></Text>
                    ) : null}
                    <Text style={styles.detailText}>Customer: {order.customerName}</Text>
                    <Text style={styles.detailText}>Service: {order.serviceType}</Text>
                    <Text style={styles.detailText}>Date: {new Date(order.date).toLocaleString()}</Text>

                    <TouchableOpacity style={styles.refreshButton} onPress={() => fetchStatus()}>
                        <Text style={styles.refreshButtonText}>REFRESH STATUS</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    },
    label: {
        fontSize: 16,
        marginBottom: 5
    },
    searchContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        gap: 10
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        borderRadius: 5,
    },
    resultContainer: {
        marginTop: 20,
        padding: 20,
        backgroundColor: '#f9f9f9',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#eee'
    },
    resultText: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center'
    },
    timelineContainer: {
        marginBottom: 20,
        paddingLeft: 10
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20, // Space for line
        position: 'relative'
    },
    circle: {
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2
    },
    activeCircle: {
        backgroundColor: '#28a745'
    },
    inactiveCircle: {
        backgroundColor: '#e0e0e0'
    },
    checkmark: {
        color: '#fff',
        fontWeight: 'bold'
    },
    stepTextContainer: {
        marginLeft: 15,
        flexDirection: 'row',
        alignItems: 'center'
    },
    stepLabel: {
        fontSize: 16,
        fontWeight: 'bold'
    },
    activeLabel: {
        color: '#28a745'
    },
    inactiveLabel: {
        color: '#aaa'
    },
    currentIndicator: {
        marginLeft: 10,
        color: '#007bff',
        fontStyle: 'italic',
        fontSize: 12
    },
    line: {
        position: 'absolute',
        left: 14, // Center of circle (30/2)-1
        top: 30,
        width: 2,
        height: 20, // Fills gap to next item
        zIndex: 1
    },
    activeLine: {
        backgroundColor: '#28a745'
    },
    inactiveLine: {
        backgroundColor: '#e0e0e0'
    },
    divider: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 15
    },
    detailText: {
        fontSize: 16,
        marginBottom: 5,
        color: '#555'
    },
    refreshButton: {
        marginTop: 20,
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center'
    },
    refreshButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16
    },
    error: {
        color: 'red',
        marginTop: 10,
        textAlign: 'center'
    }
});

export default StatusScreen;
