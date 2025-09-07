import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { Home, GraduationCap, Bell, Gift, Mail } from "lucide-react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: isDark ? "#333333" : "#EAEAEA",
          paddingTop: 4,
        },
        tabBarActiveTintColor: "#6A003A", // Wine red
        tabBarInactiveTintColor: isDark ? "#9CA3AF" : "#9B9B9B",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "500",
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "ホーム",
          tabBarIcon: ({ color, size }) => <Home color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="alumni"
        options={{
          title: "卒業生情報",
          tabBarIcon: ({ color, size }) => (
            <GraduationCap color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="announcements"
        options={{
          title: "お知らせ",
          tabBarIcon: ({ color, size }) => <Bell color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="donations"
        options={{
          title: "寄付",
          tabBarIcon: ({ color, size }) => <Gift color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "お問い合わせ",
          tabBarIcon: ({ color, size }) => <Mail color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}
