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
  ChevronRight,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";

export default function AnnouncementsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Sample announcements data
  const announcements = [
    {
      id: 1,
      title: "2024年度同窓会総会開催のお知らせ",
      date: "2024年3月15日",
      category: "イベント",
      excerpt: "今年度の同窓会総会を下記の通り開催いたします。多くの皆様のご参加をお待ちしております。",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 2,
      title: "楓園祭2024のボランティア募集について",
      date: "2024年3月12日",
      category: "募集",
      excerpt: "今年の楓園祭開催にあたり、当日のボランティアスタッフを募集いたします。",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 3,
      title: "新校舎建設計画に関するご報告",
      date: "2024年3月10日",
      category: "お知らせ",
      excerpt: "学院の新校舎建設計画について、詳細が決定いたしましたのでご報告いたします。",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 4,
      title: "奨学金制度の変更について",
      date: "2024年3月8日",
      category: "制度変更",
      excerpt: "2024年度より奨学金制度の一部が変更となります。詳細をご確認ください。",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 5,
      title: "卒業生講演会「グローバル社会での活躍」",
      date: "2024年3月5日",
      category: "講演会",
      excerpt: "国際的に活躍する卒業生による講演会を開催いたします。参加費無料です。",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 6,
      title: "図書館システム更新のお知らせ",
      date: "2024年3月3日",
      category: "システム",
      excerpt: "図書館の検索システムが新しくなりました。使用方法については案内をご覧ください。",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "イベント":
        return "#FF6B6B";
      case "募集":
        return "#4ECDC4";
      case "お知らせ":
        return "#45B7D1";
      case "制度変更":
        return "#FFA726";
      case "講演会":
        return "#AB47BC";
      case "システム":
        return "#66BB6A";
      default:
        return "#6A003A";
    }
  };

  const renderAnnouncementCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        marginBottom: 16,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => router.push(`/announcements/${item.id}`)}
    >
      <View style={{ flexDirection: "row", marginBottom: 12 }}>
        <Image
          source={{ uri: item.image }}
          style={{
            width: 80,
            height: 80,
            borderRadius: 8,
            marginRight: 16,
          }}
          contentFit="cover"
        />
        <View style={{ flex: 1 }}>
          <View
            style={{
              alignSelf: "flex-start",
              backgroundColor: getCategoryColor(item.category),
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
              marginBottom: 8,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontFamily: "NotoSansJP_500Medium",
                color: "#FFFFFF",
              }}
            >
              {item.category}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 16,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              lineHeight: 22,
              marginBottom: 4,
            }}
          >
            {item.title}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Calendar size={14} color={isDark ? "#9CA3AF" : "#6B7280"} />
            <Text
              style={{
                fontSize: 12,
                fontFamily: "NotoSansJP_400Regular",
                color: isDark ? "#9CA3AF" : "#6B7280",
                marginLeft: 4,
              }}
            >
              {item.date}
            </Text>
          </View>
        </View>
        <ChevronRight size={20} color={isDark ? "#9CA3AF" : "#9B9B9B"} />
      </View>
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_400Regular",
          color: isDark ? "#CCCCCC" : "#374151",
          lineHeight: 20,
        }}
      >
        {item.excerpt}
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
          お知らせ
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
        {/* Category Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 24 }}
          contentContainerStyle={{ paddingRight: 20 }}
        >
          {["すべて", "イベント", "募集", "お知らせ", "制度変更", "講演会", "システム"].map((category) => (
            <TouchableOpacity
              key={category}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 8,
                borderRadius: 20,
                backgroundColor: category === "すべて" ? "#6A003A" : (isDark ? "#333333" : "#E5E7EB"),
                marginRight: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: "NotoSansJP_500Medium",
                  color: category === "すべて" ? "#FFFFFF" : (isDark ? "#FFFFFF" : "#374151"),
                }}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Announcements List */}
        <View>
          {announcements.map(renderAnnouncementCard)}
        </View>
      </ScrollView>
    </View>
  );
}