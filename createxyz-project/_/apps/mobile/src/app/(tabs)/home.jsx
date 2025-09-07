import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  useColorScheme,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  ChevronRight,
  MapPin,
  Calendar,
  BookOpen,
  ShoppingBag,
  Users,
  Star,
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";
import { useState, useEffect } from "react";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [currentSlide, setCurrentSlide] = useState(0);

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Hero images for the slider
  const heroImages = [
    "https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  ];

  // Sample news data
  const newsItems = [
    {
      id: 1,
      title: "2024年度同窓会総会のお知らせ",
      date: "2024年3月15日",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 2,
      title: "楓園祭の開催について",
      date: "2024年3月10日",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 3,
      title: "新校舎建設のご報告",
      date: "2024年3月5日",
      image:
        "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
  ];

  // Sample alumni topics
  const alumniTopics = [
    {
      id: 1,
      title: "卒業生による講演会「起業家精神について」",
      date: "2024年3月20日",
      image:
        "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
    {
      id: 2,
      title: "卒業生の書籍出版記念イベント",
      date: "2024年3月18日",
      image:
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    },
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  const renderNewsCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        marginRight: 16,
        width: 280,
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
          height: 140,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
        contentFit="cover"
      />
      <View style={{ padding: 16 }}>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_500Medium",
            color: isDark ? "#FFFFFF" : "#000000",
            lineHeight: 22,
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
          }}
        >
          {item.date}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderAlumniCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        marginBottom: 12,
        padding: 16,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => router.push(`/alumni-topics/${item.id}`)}
    >
      <Image
        source={{ uri: item.image }}
        style={{
          width: 60,
          height: 60,
          borderRadius: 8,
          marginRight: 16,
        }}
        contentFit="cover"
      />
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_500Medium",
            color: isDark ? "#FFFFFF" : "#000000",
            lineHeight: 22,
            marginBottom: 4,
          }}
        >
          {item.title}
        </Text>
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
      <ChevronRight size={20} color={isDark ? "#9CA3AF" : "#9B9B9B"} />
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
            color: "#1E40AF",
            letterSpacing: 1,
          }}
        >
          岩手県立遠野高等学校同窓会
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            marginTop: 4,
          }}
        >
          同窓会アプリ
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image Slider */}
        <View style={{ height: 200, position: "relative", marginBottom: 24 }}>
          {heroImages.map((image, index) => (
            <Image
              key={index}
              source={{ uri: image }}
              style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                opacity: index === currentSlide ? 1 : 0,
              }}
              contentFit="cover"
              transition={500}
            />
          ))}
          {/* Slide indicators */}
          <View
            style={{
              position: "absolute",
              bottom: 16,
              left: 0,
              right: 0,
              flexDirection: "row",
              justifyContent: "center",
            }}
          >
            {heroImages.map((_, index) => (
              <View
                key={index}
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor:
                    index === currentSlide
                      ? "#1E40AF"
                      : "rgba(255,255,255,0.5)",
                  marginHorizontal: 4,
                }}
              />
            ))}
          </View>
        </View>

        {/* News Section */}
        <View style={{ marginBottom: 32 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: 20,
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontFamily: "NotoSansJP_700Bold",
                color: isDark ? "#FFFFFF" : "#000000",
              }}
            >
              ニュース
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/news")}
              style={{ flexDirection: "row", alignItems: "center" }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: "#1E40AF",
                  marginRight: 4,
                }}
              >
                もっと見る
              </Text>
              <ChevronRight size={16} color="#1E40AF" />
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 4 }}
          >
            {newsItems.map(renderNewsCard)}
          </ScrollView>
        </View>

        {/* Shortcut Buttons */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            {[
              { icon: Users, title: "同窓会活動", route: "/alumni-activities" },
              {
                icon: BookOpen,
                title: "部活動報告",
                route: "/club-activities",
              },
              { icon: Star, title: "進路概要", route: "/career-guidance" },
              { icon: MapPin, title: "ギャラリー", route: "/gallery" },
            ].map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  width: "48%",
                  backgroundColor: "#1E40AF",
                  borderRadius: 12,
                  padding: 20,
                  alignItems: "center",
                  marginBottom: 12,
                }}
                onPress={() => router.push(item.route)}
              >
                <item.icon size={32} color="#FFFFFF" />
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_500Medium",
                    color: "#FFFFFF",
                    marginTop: 8,
                    textAlign: "center",
                  }}
                >
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Alumni Topics Section */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontFamily: "NotoSansJP_700Bold",
                color: isDark ? "#FFFFFF" : "#000000",
              }}
            >
              卒業生トピックス
            </Text>
            <TouchableOpacity
              onPress={() => router.push("/alumni-topics")}
              style={{ flexDirection: "row", alignItems: "center" }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: "#1E40AF",
                  marginRight: 4,
                }}
              >
                もっと見る
              </Text>
              <ChevronRight size={16} color="#1E40AF" />
            </TouchableOpacity>
          </View>
          {alumniTopics.map(renderAlumniCard)}
        </View>
      </ScrollView>
    </View>
  );
}
