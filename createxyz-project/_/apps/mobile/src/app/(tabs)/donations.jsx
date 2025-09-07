import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  Heart,
  Star,
  GraduationCap,
  Building,
  BookOpen,
  Users,
  ChevronRight,
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";

export default function DonationsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Donation categories
  const donationCategories = [
    {
      id: 1,
      title: "奨学金支援",
      description: "未来の学生たちを支援するための奨学金基金",
      icon: GraduationCap,
      color: "#4ECDC4",
      amount: "¥10,000",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 2,
      title: "新校舎建設支援",
      description: "新しい学習環境整備のための建設資金",
      icon: Building,
      color: "#FF6B6B",
      amount: "¥50,000",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 3,
      title: "図書館充実化",
      description: "図書館の書籍や設備充実のための支援",
      icon: BookOpen,
      color: "#45B7D1",
      amount: "¥5,000",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 4,
      title: "課外活動支援",
      description: "クラブ活動や課外プログラムの充実化",
      icon: Users,
      color: "#AB47BC",
      amount: "¥20,000",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
  ];

  // Recent donation updates
  const donationUpdates = [
    {
      id: 1,
      title: "奨学金基金が目標額の80%に到達",
      date: "2024年3月15日",
      description: "多くの皆様のご支援により、奨学金基金が大幅に増加いたしました。",
    },
    {
      id: 2,
      title: "新校舎建設プロジェクト進行中",
      date: "2024年3月10日",
      description: "ご寄付いただいた資金により、新校舎の建設が順調に進んでおります。",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const renderDonationCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 16,
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        overflow: "hidden",
      }}
      onPress={() => router.push(`/donations/${item.id}`)}
    >
      <Image
        source={{ uri: item.image }}
        style={{
          width: "100%",
          height: 160,
        }}
        contentFit="cover"
      />
      
      <View style={{ padding: 20 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <View
            style={{
              backgroundColor: item.color,
              borderRadius: 8,
              padding: 8,
              marginRight: 12,
            }}
          >
            <item.icon size={20} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={{
                fontSize: 18,
                fontFamily: "NotoSansJP_700Bold",
                color: isDark ? "#FFFFFF" : "#000000",
                marginBottom: 4,
              }}
            >
              {item.title}
            </Text>
            <Text
              style={{
                fontSize: 12,
                fontFamily: "NotoSansJP_400Regular",
                color: item.color,
                fontWeight: "600",
              }}
            >
              推奨寄付額: {item.amount}
            </Text>
          </View>
        </View>
        
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#CCCCCC" : "#6B7280",
            lineHeight: 20,
            marginBottom: 16,
          }}
        >
          {item.description}
        </Text>
        
        <TouchableOpacity
          style={{
            backgroundColor: "#6A003A",
            borderRadius: 8,
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
          onPress={() => router.push(`/donations/${item.id}`)}
        >
          <Heart size={16} color="#FFFFFF" />
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_500Medium",
              color: "#FFFFFF",
              marginLeft: 8,
            }}
          >
            寄付する
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderUpdateCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_700Bold",
            color: isDark ? "#FFFFFF" : "#000000",
            flex: 1,
            lineHeight: 22,
          }}
        >
          {item.title}
        </Text>
        <ChevronRight size={20} color={isDark ? "#9CA3AF" : "#9B9B9B"} />
      </View>
      
      <Text
        style={{
          fontSize: 12,
          fontFamily: "NotoSansJP_400Regular",
          color: "#6A003A",
          marginBottom: 8,
        }}
      >
        {item.date}
      </Text>
      
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_400Regular",
          color: isDark ? "#CCCCCC" : "#6B7280",
          lineHeight: 20,
        }}
      >
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? "#121212" : "#F5F2F0" }}>
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* Header */}
      <View
        style={{
          paddingTop: insets.top + 16,
          paddingHorizontal: 20,
          paddingBottom: 16,
          backgroundColor: isDark ? "#121212" : "#F5F2F0",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontFamily: "NotoSansJP_700Bold",
            color: "#6A003A",
            letterSpacing: 1,
          }}
        >
          東洋英和女学院
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_500Medium",
            color: isDark ? "#FFFFFF" : "#000000",
            marginTop: 4,
          }}
        >
          寄付
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View
          style={{
            backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
            borderRadius: 16,
            padding: 24,
            marginBottom: 32,
            alignItems: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          <View
            style={{
              backgroundColor: "#6A003A",
              borderRadius: 20,
              padding: 16,
              marginBottom: 16,
            }}
          >
            <Star size={32} color="#FFD700" />
          </View>
          
          <Text
            style={{
              fontSize: 22,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              textAlign: "center",
              marginBottom: 12,
            }}
          >
            母校の未来を支援する
          </Text>
          
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#CCCCCC" : "#6B7280",
              textAlign: "center",
              lineHeight: 20,
              marginBottom: 20,
            }}
          >
            皆様からのご寄付により、東洋英和女学院は次世代の学生たちにより良い教育環境を提供し続けることができます。
          </Text>
          
          <TouchableOpacity
            style={{
              backgroundColor: "#6A003A",
              borderRadius: 12,
              paddingVertical: 14,
              paddingHorizontal: 24,
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <Heart size={16} color="#FFFFFF" />
            <Text
              style={{
                fontSize: 16,
                fontFamily: "NotoSansJP_500Medium",
                color: "#FFFFFF",
                marginLeft: 8,
              }}
            >
              今すぐ寄付する
            </Text>
          </TouchableOpacity>
        </View>

        {/* Donation Categories */}
        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 20,
            }}
          >
            寄付先を選ぶ
          </Text>
          
          {donationCategories.map(renderDonationCard)}
        </View>

        {/* Recent Updates */}
        <View>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 20,
            }}
          >
            寄付の活用報告
          </Text>
          
          {donationUpdates.map(renderUpdateCard)}
        </View>
      </ScrollView>
    </View>
  );
}