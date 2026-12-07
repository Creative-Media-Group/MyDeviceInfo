import { about_title, title } from "@/localisation/text";
import { DarkTheme, DefaultTheme, Icon, Label, ThemeProvider } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";
import { useColorScheme } from "react-native";

export default function RootLayout() {
  const colorSheme = useColorScheme();
  return (
    <ThemeProvider value={colorSheme === "dark" ? DarkTheme : DefaultTheme}>
      <NativeTabs iconColor={"red"} badgeBackgroundColor={"red"}>
        <NativeTabs.Trigger name="home">
          <Icon
            sf={"house"} md={"home"}
          />
          <Label>{title}</Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="about">
          <Icon
            sf={"info"} md={"info"}
          />
          <Label>{about_title}</Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
