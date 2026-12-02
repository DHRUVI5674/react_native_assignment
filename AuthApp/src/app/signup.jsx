
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import React, { useState } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const signup = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPass] = useState("");
    const [cpassword, setCPass] = useState("");

    const handleSignup = async () => {
        if (!name || !email || !password || !cpassword) {
            Alert.alert("Error", "Please enter all the fields");
            return;
        }

        if (password !== cpassword) {
            Alert.alert("Error", "Confirm Password is incorrect");
            return;
        }

        const user = { name, email, password };

        try {
            await AsyncStorage.setItem("user", JSON.stringify(user));
            Alert.alert("Success", "Signup Successful!", [
                {
                    text: "OK",
                    onPress: () => router.replace("/")
                }
            ]);
        } catch (error) {
            Alert.alert("Error", "Something went wrong");
        }
    };

    return (
        <View style={styles.container}>

            <View style={styles.card}>
                <Text style={styles.logo}>Create Account</Text>
                <Text style={styles.subtitle}>
                    Sign up to get started
                </Text>

                <Text style={styles.label}>Full Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Enter your name"
                    value={name}
                    onChangeText={setName}
                />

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
                    placeholder="Enter password"
                    secureTextEntry
                    value={password}
                    onChangeText={setPass}
                />

                <Text style={styles.label}>Confirm Password</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Confirm your password"
                    secureTextEntry
                    value={cpassword}
                    onChangeText={setCPass}
                />

                <View style={styles.button}>
                    <Button title="Create Account" color="#2563EB" onPress={handleSignup} />
                </View>

                <Text style={styles.footer}>
                    Already have an account?
                </Text>

                <Text
                    style={styles.link}
                    onPress={() => router.replace("/")}
                >
                    Login
                </Text>
            </View>

        </View>
    );
};

export default signup;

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
        marginBottom: 25,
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
        marginBottom: 16,
        fontSize: 15,
        backgroundColor: "#F8FAFC"
    },
    button: {
        marginTop: 8,
        borderRadius: 10,
        overflow: "hidden"
    },
    footer: {
        textAlign: "center",
        color: "#64748B",
        marginTop: 22
    },
    link: {
        textAlign: "center",
        color: "#2563EB",
        fontWeight: "bold",
        marginTop: 7,
        fontSize: 16
    }
});
