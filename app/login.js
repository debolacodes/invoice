import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Text, Title } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { useRouter, Link } from 'expo-router';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { signIn, signInWithGoogle } = useAuth();
    const router = useRouter();

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        setLoading(true);
        try {
            await signIn(email, password);
            // MainLayout will handle redirection
        } catch (error) {
            Alert.alert('Login Failed', error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        // Implement Google Sign In
        try {
            // Placeholder for actual google sign in trigger if needed
            // await signInWithGoogle();
            Alert.alert("Info", "Google Sign In setup required");
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <View style={styles.container}>
            <Title style={styles.title}>Invoice App Login</Title>
            <TextInput
                label="Email"
                value={email}
                onChangeText={setEmail}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
            />
            <TextInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                secureTextEntry
                style={styles.input}
            />
            <Button
                mode="contained"
                onPress={handleLogin}
                loading={loading}
                style={styles.button}
            >
                Login
            </Button>

            <Button
                mode="outlined"
                onPress={handleGoogleLogin}
                style={styles.googleButton}
                icon="google"
            >
                Sign in with Google
            </Button>

            <Link href="/signup" asChild>
                <Button mode="text" style={styles.link}>
                    Don't have an account? Sign Up
                </Button>
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    input: {
        marginBottom: 10,
    },
    button: {
        marginTop: 10,
        padding: 5,
    },
    googleButton: {
        marginTop: 10,
        padding: 5,
        borderColor: '#DB4437',
    },
    link: {
        marginTop: 15,
    },
});
