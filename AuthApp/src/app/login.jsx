
import { StyleSheet, Text, View, Alert, TextInput, Button } from 'react-native';
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from "expo-router";

const login = () => {

    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const handleLogin = async () => {
        const data = await AsyncStorage.getItem("user");

        if (data === null) {
            Alert.alert("Error", "No user found. Please Signup first.");
            return;
        }

        const user = JSON.parse(data);

        if (email !== user.email || pass !== user.password) {
            Alert.alert("Error", "Invalid credentials");
            return;
        }
            await AsyncStorage.setItem("isLoggedIn", "true");

router.replace("/(tabs)/home");

    };

    return (
        <View style={styles.container}>

            <View style={styles.card}>

                <Text style={styles.logo}>Welcome Back!</Text>
                <Text style={styles.subtitle}>
                    Login to continue
                </Text>

                <Text style={styles.label}>Email Address</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your email"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                />

                <Text style={styles.label}>Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your password"
                    secureTextEntry
                    value={pass}
                    onChangeText={setPass}
                />

                <View style={styles.button}>
                    <Button
                        title="Login"
                        color="#2563EB"
                        onPress={handleLogin}
                    />
                </View>

                <Text style={styles.footer}>
                    Don't have an account?
                </Text>

                <Text
                    style={styles.link}
                    onPress={() => router.replace("/signup")}
                >
                    Create New Account
                </Text>

            </View>

        </View>
    );
};

export default login;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#EFF6FF",
        justifyContent: "center",
        padding: 20
    },
    card: {
        backgroundColor: "#FFFFFF",
        padding: 25,
        borderRadius: 18,
        elevation: 5
    },
    logo: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#1E40AF",
        textAlign: "center"
    },
    subtitle: {
        fontSize: 14,
        color: "#64748B",
        textAlign: "center",
        marginBottom: 30,
        marginTop: 8
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#334155",
        marginBottom: 7
    },
    input: {
        borderWidth: 1,
        borderColor: "#CBD5E1",
        borderRadius: 10,
        padding: 13,
        marginBottom: 20,
        fontSize: 15,
        backgroundColor: "#F8FAFC"
    },
    button: {
        marginTop: 5,
        borderRadius: 10,
        overflow: "hidden"
    },
    footer: {
        textAlign: "center",
        color: "#64748B",
        marginTop: 25
    },
    link: {
        textAlign: "center",
        color: "#2563EB",
        fontWeight: "bold",
        marginTop: 7,
        fontSize: 16
    }
});
