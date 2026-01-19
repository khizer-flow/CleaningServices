import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Alert, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../services/api';
import SuccessModal from '../components/SuccessModal';

const BookingScreen = ({ route, navigation }) => {
    const { service } = route.params || { service: { name: 'Service', price: '$0' } };

    // State
    const [customerName, setCustomerName] = useState('');
    const [frequency, setFrequency] = useState('Weekly');
    const [selectedTime, setSelectedTime] = useState('10:00');
    const [showSuccess, setShowSuccess] = useState(false);
    const [createdOrder, setCreatedOrder] = useState(null);

    const frequencies = ['Weekly', 'Bi-Weekly', 'Monthly'];
    const times = ['07:00 AM', '10:00 AM', '02:00 PM', '04:00 PM'];

    const submitBooking = async () => {
        if (!customerName) {
            Alert.alert('Missing Name', 'Please enter your name.');
            return;
        }

        try {
            // Minimal payload + simulated date for now
            const bookingData = {
                customerName,
                serviceType: service.name + ` (${frequency})`,
                date: new Date().toISOString(), // Use current date for simplicity in this UI demo
                time: selectedTime
            };

            const response = await api.post('/orders', bookingData);
            setCreatedOrder(response.data);
            setShowSuccess(true);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to submit booking');
        }
    };

    const handleBackHome = () => {
        setShowSuccess(false);
        navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#333" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Book Service</Text>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* Illustration Placeholder */}
                <View style={styles.illustrationContainer}>
                    <View style={styles.illustrationCircle}>
                        <Ionicons name="person" size={50} color="#FF7F7F" />
                    </View>
                    <Text style={styles.serviceName}>{service.name}</Text>
                    <Text style={styles.servicePrice}>{service.price}</Text>
                </View>

                {/* Location Input (Mock Dropdown) */}
                <Text style={styles.label}>Location</Text>
                <View style={styles.locationContainer}>
                    <Ionicons name="location" size={20} color="#FF7F7F" />
                    <Text style={styles.locationText}>Toronto, Canada</Text>
                    <Ionicons name="chevron-down" size={20} color="#ccc" style={{ marginLeft: 'auto' }} />
                </View>

                {/* Frequency Chips */}
                <Text style={styles.label}>Frequency</Text>
                <View style={styles.chipsContainer}>
                    {frequencies.map((freq) => (
                        <TouchableOpacity
                            key={freq}
                            style={[
                                styles.chip,
                                frequency === freq ? styles.activeChip : styles.inactiveChip
                            ]}
                            onPress={() => setFrequency(freq)}
                        >
                            <Text style={[
                                styles.chipText,
                                frequency === freq ? styles.activeChipText : styles.inactiveChipText
                            ]}>{freq}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Time Chips */}
                <Text style={styles.label}>Work Time</Text>
                <View style={styles.chipsContainer}>
                    {times.map((time) => (
                        <TouchableOpacity
                            key={time}
                            style={[
                                styles.chip,
                                selectedTime === time ? styles.activeChip : styles.inactiveChip
                            ]}
                            onPress={() => setSelectedTime(time)}
                        >
                            <Text style={[
                                styles.chipText,
                                selectedTime === time ? styles.activeChipText : styles.inactiveChipText
                            ]}>{time}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Name Input (Keeping it simple but styled) */}
                <Text style={styles.label}>Your Details</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your full name"
                    placeholderTextColor="#aaa"
                    value={customerName}
                    onChangeText={setCustomerName}
                />

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Bottom Button */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.bookButton} onPress={submitBooking}>
                    <Text style={styles.bookButtonText}>Confirm Booking</Text>
                </TouchableOpacity>
            </View>

            <SuccessModal
                visible={showSuccess}
                onClose={() => setShowSuccess(false)}
                onHome={handleBackHome}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 10,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',
    },
    scrollContent: {
        paddingHorizontal: 25,
    },
    illustrationContainer: {
        alignItems: 'center',
        marginVertical: 20,
    },
    illustrationCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FFF0F0', // Light Coral
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    serviceName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#333',
    },
    servicePrice: {
        fontSize: 16,
        color: '#888',
        marginTop: 5,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 15,
        marginTop: 10,
    },
    locationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9F9F9',
        padding: 15,
        borderRadius: 20,
        marginBottom: 10,
    },
    locationText: {
        fontSize: 16,
        color: '#333',
        marginLeft: 10,
        fontWeight: '500',
    },
    chipsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
        marginBottom: 10,
    },
    chip: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: '#eee',
        marginBottom: 5,
    },
    inactiveChip: {
        backgroundColor: '#fff',
        borderColor: '#eee',
    },
    activeChip: {
        backgroundColor: '#FF7F7F', // Coral
        borderColor: '#FF7F7F',
    },
    chipText: {
        fontSize: 14,
        fontWeight: '600',
    },
    inactiveChipText: {
        color: '#888',
    },
    activeChipText: {
        color: '#fff',
    },
    input: {
        backgroundColor: '#F9F9F9',
        borderRadius: 20,
        padding: 15,
        fontSize: 16,
        color: '#333',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    bookButton: {
        backgroundColor: '#000',
        borderRadius: 25,
        paddingVertical: 18,
        alignItems: 'center',
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    }
});

export default BookingScreen;
