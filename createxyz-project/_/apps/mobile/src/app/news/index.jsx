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
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";

export default function NewsListScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Sample news data - expanded list
  const newsItems = [
    {
      id: 1,
      title: "2024年度同窓会総会のお知らせ",
      date: "2024年3月15日",
      category: "イベント",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      excerpt: "今年度の同窓会総会を開催いたします。多くの皆様のご参加をお待ちしております。",
    },
    {
      id: 2,
      title: "楓園祭の開催について",
      date: "2024年3月10日", 
      category: "学校行事",
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      excerpt: "今年も楓園祭を開催いたします。卒業生の皆様もぜひご参加ください。",
    },
    {
      id: 3,
      title: "新校舎建設のご報告",
      date: "2024年3月5日",
      category: "お知らせ",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      excerpt: "新校舎の建設工事が順調に進んでおります。完成予定日などをお知らせいたします。",
    },
    {
      id: 4,
      title: "卒業生講演会「グローバル社会での活躍」",
      date: "2024年2月28日",
      category: "イベント",
      image: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      excerpt: "国際的に活躍する卒業生による講演会を開催いたします。",
    },
    {
      id: 5,
      title: "春期休暇中の図書館利用について",
      date: "2024年2月25日",
      category: "図書館",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      excerpt: "春期休暇中の図書館開館時間と利用方法についてお知らせいたします。",
    },
    {
      id: 6,
      title: "創立記念日記念礼拝のご案内",
      date: "2024年2月20日",
      category: "礼拝",
      image: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      excerpt: "創立記念日を記念して特別礼拝を行います。卒業生の皆様もご参加いただけます。",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case "イベント":
        return "#6A003A";
      case "学校行事":
        return "#2563EB";
      case "お知らせ":
        return "#059669";
      case "図書館":
        return "#7C3AED";
      case "礼拝":
        return "#DC2626";
      default:
        return "#6B7280";
    }
  };

  const renderNewsItem = (item) => (
    <TouchableOpacity
      key={item.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => router.push(`/news/${item.id}`)}
    >
      <Image
        source={{ uri: item.image }}
        style={{
          width: "100%",
          height: 160,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
        contentFit="cover"
      />
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 8 }}>
          <View
            style={{
              backgroundColor: getCategoryColor(item.category),
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
              marginRight: 12,
            }}
          >
            <Text
              style={{
                fontSize: 12,
                fontFamily: "NotoSansJP_500Medium",
                color: "#FFFFFF",
              }}
            >
              {item.category}
            </Text>
          </View>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#9CA3AF" : "#6B7280",
            }}
          >
            {item.date}
          </Text>
        </View>
        <Text
          style={{
            fontSize: 18,
            fontFamily: "NotoSansJP_700Bold",
            color: isDark ? "#FFFFFF" : "#000000",
            lineHeight: 26,
            marginBottom: 8,
          }}
        >
          {item.title}
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            lineHeight: 20,
          }}
        >
          {item.excerpt}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "flex-end",
            marginTop: 12,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_500Medium",
              color: "#6A003A",
              marginRight: 4,
            }}
          >
            詳細を見る
          </Text>
          <ChevronRight size={16} color="#6A003A" />
        </View>
      </View>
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
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40,
            height: 40,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ChevronLeft size={24} color={isDark ? "#FFFFFF" : "#000000"} />
        </TouchableOpacity>
        <View style={{ flex: 1, alignItems: "center", marginRight: 40 }}>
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
        </View>
      </View>

      {/* Page Title */}
      <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
        <Text
          style={{
            fontSize: 28,
            fontFamily: "NotoSansJP_700Bold",
            color: isDark ? "#FFFFFF" : "#000000",
          }}
        >
          ニュース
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
        {newsItems.map(renderNewsItem)}
      </ScrollView>
    </View>
  );
}