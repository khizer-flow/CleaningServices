import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
    return (
        <View style={styles.container}>
            {/* Abstract Shape Background */}
            <View style={styles.topShape} />

            <View style={styles.content}>
                {/* Placeholder Illustration */}
                <View style={styles.illustrationContainer}>
                    <Ionicons name="sparkles" size={100} color="#FF7F7F" />
                </View>

                <View style={styles.textContainer}>
                    <Text style={styles.title}>Clean Home{'\n'}Clean Life</Text>
                    <Text style={styles.subtitle}>Book trusted cleaners and handymen at the tap of a button.</Text>
                </View>

                {/* Start Button */}
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.replace('Login')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Start</Text>
                    <Ionicons name="arrow-forward" size={24} color="#FFF" />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    topShape: {
        position: 'absolute',
        top: -100,
        left: -50,
        width: width + 100,
        height: height * 0.45,
        backgroundColor: '#FF7F7F', // Soft Coral
        borderRadius: 200,
        transform: [{ scaleX: 1.5 }],
        opacity: 0.15,
    },
    content: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 30,
        paddingBottom: 50,
        paddingTop: height * 0.15,
    },
    illustrationContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 200,
    },
    textContainer: {
        marginTop: 20,
    },
    title: {
        fontSize: 42,
        fontWeight: 'bold',
        color: '#333333',
        lineHeight: 50,
        marginBottom: 15,
    },
    subtitle: {
        fontSize: 16,
        color: '#888888',
        lineHeight: 24,
    },
    button: {
        backgroundColor: '#000000', // Black pill button
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        paddingHorizontal: 30,
        borderRadius: 40,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default WelcomeScreen;
