
import React, { useEffect, useState } from "react";

import {
    View,
    Text,
    StyleSheet,
    StatusBar,
    ScrollView,
    Image
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

const Home = () => {

    const [name, setName] = useState("Friend");

    useEffect(() => {
        const getUser = async () => {
            try {
                const data = await AsyncStorage.getItem("user");

                if (data) {
                    const user = JSON.parse(data);
                    setName(user.name || "Friend");
                }
            } catch (error) {
                console.log(error);
            }
        };

        getUser();
    }, []);

    return (
        <View style={styles.container}>

            <StatusBar
                backgroundColor="#F5F3FF"
                barStyle="dark-content"
            />

            <ScrollView showsVerticalScrollIndicator={false}>

                {/* Header */}

                <View style={styles.header}>
                    <View>
                        <Text style={styles.topText}>
                            YOUR HAPPY PLACE ✨
                        </Text>

                        <Text style={styles.heading}>
                            Hello, {name}!
                        </Text>
                    </View>

                    <View style={styles.profile}>
                        <Text style={styles.profileText}>
                            {name.charAt(0).toUpperCase()}
                        </Text>
                    </View>
                </View>


                {/* Avatar Section */}

                <View style={styles.avatarSection}>

                    <View style={styles.avatarGlow} />

                    {/* Replace with your downloaded 3D avatar image */}
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarEmoji}>🤖</Text>
                        <Text style={styles.avatarHint}>
                            Your Friendly Companion
                        </Text>
                    </View>

                    <View style={styles.helloBadge}>
                        <Text style={styles.helloText}>
                            👋 HELLO THERE!
                        </Text>
                    </View>

                </View>


                {/* Avatar Message */}

                <View style={styles.messageCard}>

                    <Text style={styles.messageTitle}>
                        Hey {name}! 💜
                    </Text>

                    <Text style={styles.message}>
                        I'm so happy to see you today!
                        Remember, you are capable of amazing things.
                        Keep smiling and keep shining!
                    </Text>

                    <Text style={styles.signature}>
                        — Your Little Companion ✨
                    </Text>

                </View>


                {/* Best Wishes */}

                <Text style={styles.sectionTitle}>
                    A LITTLE WISH FOR YOU
                </Text>

                <View style={styles.wishCard}>

                    <Text style={styles.wishEmoji}>🌸</Text>

                    <Text style={styles.wishTitle}>
                        Have a Beautiful Day!
                    </Text>

                    <Text style={styles.wishDescription}>
                        May your day be filled with happiness,
                        positive energy, beautiful moments
                        and endless opportunities.
                    </Text>

                </View>


                {/* Motivation */}

                <View style={styles.motivationCard}>

                    <Text style={styles.motivationLabel}>
                        TODAY'S REMINDER
                    </Text>

                    <Text style={styles.quote}>
                        "Believe in yourself. Every small step
                        takes you closer to your dreams."
                    </Text>

                    <Text style={styles.heart}>
                        Made with love ❤️
                    </Text>

                </View>

                <View style={{ height: 35 }} />

            </ScrollView>
        </View>
    );
};

export default Home;


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#F5F3FF",
    },

    header: {
        paddingTop: 60,
        paddingHorizontal: 24,
        paddingBottom: 15,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    topText: {
        fontSize: 10,
        fontWeight: "bold",
        color: "#9886C4",
        letterSpacing: 2,
    },

    heading: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#30234A",
        marginTop: 8,
    },

    profile: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: "#DCD0FF",
        justifyContent: "center",
        alignItems: "center",
    },

    profileText: {
        color: "#6941A5",
        fontSize: 21,
        fontWeight: "bold",
    },

    avatarSection: {
        height: 300,
        marginHorizontal: 20,
        marginTop: 10,
        borderRadius: 30,
        backgroundColor: "#E9E2FF",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
    },

    avatarGlow: {
        position: "absolute",
        width: 220,
        height: 220,
        borderRadius: 110,
        backgroundColor: "#D0C2FF",
        top: 35,
    },

    avatarPlaceholder: {
        alignItems: "center",
        justifyContent: "center",
    },

    avatarEmoji: {
        fontSize: 125,
    },

    avatarHint: {
        color: "#8067AE",
        fontSize: 12,
        fontWeight: "600",
        marginTop: 5,
    },

    helloBadge: {
        position: "absolute",
        top: 20,
        right: 18,
        backgroundColor: "#FFFFFF",
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 20,
        elevation: 3,
    },

    helloText: {
        color: "#8059C7",
        fontSize: 11,
        fontWeight: "bold",
    },

    messageCard: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 20,
        marginTop: 20,
        padding: 22,
        borderRadius: 24,
        elevation: 3,
        shadowColor: "#9D8CC0",
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },

    messageTitle: {
        fontSize: 23,
        fontWeight: "bold",
        color: "#49336F",
    },

    message: {
        fontSize: 14,
        color: "#777087",
        lineHeight: 23,
        marginTop: 12,
    },

    signature: {
        color: "#A184D1",
        fontSize: 12,
        fontWeight: "600",
        textAlign: "right",
        marginTop: 15,
    },

    sectionTitle: {
        marginHorizontal: 24,
        marginTop: 30,
        marginBottom: 14,
        color: "#8D7BAE",
        fontWeight: "bold",
        fontSize: 11,
        letterSpacing: 2,
    },

    wishCard: {
        backgroundColor: "#FCE8F1",
        marginHorizontal: 20,
        borderRadius: 24,
        padding: 23,
        alignItems: "center",
    },

    wishEmoji: {
        fontSize: 36,
        marginBottom: 10,
    },

    wishTitle: {
        color: "#A34F79",
        fontSize: 20,
        fontWeight: "bold",
    },

    wishDescription: {
        color: "#966D83",
        fontSize: 13,
        lineHeight: 21,
        textAlign: "center",
        marginTop: 10,
    },

    motivationCard: {
        backgroundColor: "#DFF5EE",
        marginHorizontal: 20,
        marginTop: 18,
        borderRadius: 24,
        padding: 23,
    },

    motivationLabel: {
        color: "#408D76",
        fontSize: 10,
        fontWeight: "bold",
        letterSpacing: 2,
    },

    quote: {
        color: "#286A57",
        fontSize: 18,
        fontWeight: "600",
        lineHeight: 28,
        marginTop: 15,
    },

    heart: {
        color: "#579985",
        fontSize: 12,
        marginTop: 18,
        textAlign: "right",
    },

});
