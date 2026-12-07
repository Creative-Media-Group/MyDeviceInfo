import { about_title } from "@/localisation/text";
import { Stack } from "expo-router";

export default function RootLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ title: about_title, headerLargeTitle: true }} />
        </Stack>
    )
}