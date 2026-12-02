
import React, { useEffect } from "react";
import {
    Stack,
    router,
    useSegments,
    useRootNavigationState
} from "expo-router";

import AsyncStorage from "@react-native-async-storage/async-storage";

const RootLayout = () => {

    const segments = useSegments();
    const navigationState = useRootNavigationState();

    useEffect(() => {

        // Wait until navigation is ready
        if (!navigationState?.key) {
            return;
        }

        const checkAuth = async () => {

            try {
                const status = await AsyncStorage.getItem("isLoggedIn");

                const inTabs = segments[0] === "(tabs)";

                const inAuth =
                    segments[0] === "login" ||
                    segments[0] === "signup";

                if (status !== "true" && !inAuth) {
                    router.replace("/login");
                }
                else if (status === "true" && !inTabs) {
                    router.replace("/(tabs)");
                }

            } catch (error) {
                console.log("Authentication error:", error);
            }
        };

        checkAuth();

    }, [navigationState?.key, segments]);

    return (
        <Stack screenOptions={{ headerShown: false }}>

            <Stack.Screen name="login" />

            <Stack.Screen name="signup" />

            <Stack.Screen name="(tabs)" />

        </Stack>
    );
};

export default RootLayout;
