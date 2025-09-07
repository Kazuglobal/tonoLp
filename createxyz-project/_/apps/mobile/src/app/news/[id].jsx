import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Linking,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  ChevronLeft,
  Calendar,
  MapPin,
  Clock,
  Mail,
  ExternalLink,
  User,
  Phone,
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";

export default function NewsDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Sample detailed news data
  const newsDetail = {
    1: {
      title: "2024年度同窓会総会のお知らせ",
      date: "2024年3月15日",
      category: "イベント",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      eventDetails: {
        datetime: "2024年4月15日（土） 14:00-17:00",
        location: "遠野市民会館",
        deadline: "2024年4月10日（月）",
      },
      content: `
平素より本学院の教育活動にご理解とご協力を賜り、誠にありがとうございます。

来る4月15日（土）に、2024年度同窓会総会を開催いたします。今年度は「つながり～過去から未来へ～」をテーマに、多くの卒業生の皆様にお集まりいただき、学院の現状報告や今後の展望についてお話しさせていただく予定です。

また、総会終了後には懇親会も予定しておりますので、久しぶりに同期や先輩後輩との交流を深めていただければと思います。
      `,
      speaker: {
        name: "田中 美智子",
        title: "同窓会会長",
        profile:
          "1975年卒業。外務省にて長年勤務し、在外日本領事館での勤務経験も豊富。現在は国際関係学の研究に従事しながら、同窓会活動に尽力している。",
        image:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      },
      contact: {
        email: "alumni@toyoeiwa.ac.jp",
        phone: "03-3400-0987",
      },
    },
    2: {
      title: "楓園祭の開催について",
      date: "2024年3月10日",
      category: "学校行事",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      eventDetails: {
        datetime: "2024年5月18日（土）-19日（日） 10:00-16:00",
        location: "遠野高等学校全校舎",
        deadline: "入場無料・事前申込不要",
      },
      content: `
今年も楓園祭（学園祭）を開催いたします。

「繋がる心、広がる未来」をテーマに、在校生による様々な展示や発表、模擬店などをお楽しみいただけます。卒業生の皆様にも、ぜひ母校の活気ある様子をご覧いただければと思います。

特に今年は、創立記念企画として「卒業生による特別展示」も予定しております。
      `,
      speaker: {
        name: "山田 花子",
        title: "楓園祭実行委員長",
        profile:
          "現在3年生。学生会活動にも積極的に参加し、学校行事の企画運営に力を注いでいる。将来は教育関係の仕事に就くことを目指している。",
        image:
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
      },
      contact: {
        email: "info@toyoeiwa.ac.jp",
        phone: "03-3400-0123",
      },
    },
  };

  const currentNews = newsDetail[id] || newsDetail[1];

  if (!fontsLoaded) {
    return null;
  }

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${currentNews.contact.email}`);
  };

  const handleGoogleFormPress = () => {
    // In a real app, this would open a specific Google Form URL
    Linking.openURL("https://forms.google.com/");
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "イベント":
        return "#1E40AF";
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
              color: "#1E40AF",
              letterSpacing: 1,
            }}
          >
            岩手県立遠野高等学校同窓会
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image */}
        <Image
          source={{ uri: currentNews.image }}
          style={{
            width: "100%",
            height: 240,
          }}
          contentFit="cover"
        />

        <View style={{ padding: 20 }}>
          {/* Category and Date */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <View
              style={{
                backgroundColor: getCategoryColor(currentNews.category),
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 8,
                marginRight: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: "#FFFFFF",
                }}
              >
                {currentNews.category}
              </Text>
            </View>
            <Text
              style={{
                fontSize: 14,
                fontFamily: "NotoSansJP_400Regular",
                color: isDark ? "#9CA3AF" : "#6B7280",
              }}
            >
              {currentNews.date}
            </Text>
          </View>

          {/* Title */}
          <Text
            style={{
              fontSize: 24,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              lineHeight: 36,
              marginBottom: 24,
            }}
          >
            {currentNews.title}
          </Text>

          {/* Event Details */}
          <View
            style={{
              backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
              borderRadius: 12,
              padding: 20,
              marginBottom: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontFamily: "NotoSansJP_700Bold",
                color: "#1E40AF",
                marginBottom: 16,
              }}
            >
              開催概要
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Calendar size={20} color="#1E40AF" style={{ marginRight: 12 }} />
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_500Medium",
                    color: isDark ? "#FFFFFF" : "#000000",
                    marginBottom: 2,
                  }}
                >
                  ◆日時
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_400Regular",
                    color: isDark ? "#D1D5DB" : "#374151",
                  }}
                >
                  {currentNews.eventDetails.datetime}
                </Text>
              </View>
            </View>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <MapPin size={20} color="#1E40AF" style={{ marginRight: 12 }} />
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_500Medium",
                    color: isDark ? "#FFFFFF" : "#000000",
                    marginBottom: 2,
                  }}
                >
                  ◆場所
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_400Regular",
                    color: isDark ? "#D1D5DB" : "#374151",
                  }}
                >
                  {currentNews.eventDetails.location}
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Clock size={20} color="#1E40AF" style={{ marginRight: 12 }} />
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_500Medium",
                    color: isDark ? "#FFFFFF" : "#000000",
                    marginBottom: 2,
                  }}
                >
                  ◆申込期限
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_400Regular",
                    color: isDark ? "#D1D5DB" : "#374151",
                  }}
                >
                  {currentNews.eventDetails.deadline}
                </Text>
              </View>
            </View>
          </View>

          {/* Content */}
          <Text
            style={{
              fontSize: 16,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#D1D5DB" : "#374151",
              lineHeight: 24,
              marginBottom: 32,
            }}
          >
            {currentNews.content.trim()}
          </Text>

          {/* Application Section */}
          <View
            style={{
              backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
              borderRadius: 12,
              padding: 20,
              marginBottom: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontFamily: "NotoSansJP_700Bold",
                color: "#1E40AF",
                marginBottom: 16,
              }}
            >
              お申込み
            </Text>

            <TouchableOpacity
              style={{
                borderWidth: 2,
                borderColor: "#1E40AF",
                borderRadius: 8,
                padding: 16,
                marginBottom: 12,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={handleEmailPress}
            >
              <Mail size={20} color="#1E40AF" style={{ marginRight: 8 }} />
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: "NotoSansJP_500Medium",
                  color: "#1E40AF",
                }}
              >
                メールでのお申込み
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                backgroundColor: "#1E40AF",
                borderRadius: 8,
                padding: 16,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={handleGoogleFormPress}
            >
              <ExternalLink
                size={20}
                color="#FFFFFF"
                style={{ marginRight: 8 }}
              />
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: "NotoSansJP_500Medium",
                  color: "#FFFFFF",
                }}
              >
                Googleフォームでのお申込み
              </Text>
            </TouchableOpacity>
          </View>

          {/* Speaker Profile */}
          <View
            style={{
              backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
              borderRadius: 12,
              padding: 20,
              marginBottom: 24,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontFamily: "NotoSansJP_700Bold",
                color: "#1E40AF",
                marginBottom: 16,
              }}
            >
              講師
            </Text>

            <View style={{ flexDirection: "row", marginBottom: 16 }}>
              <Image
                source={{ uri: currentNews.speaker.image }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 40,
                  marginRight: 16,
                }}
                contentFit="cover"
              />
              <View style={{ flex: 1 }}>
                <Text
                  style={{
                    fontSize: 18,
                    fontFamily: "NotoSansJP_700Bold",
                    color: isDark ? "#FFFFFF" : "#000000",
                    marginBottom: 4,
                  }}
                >
                  {currentNews.speaker.name}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_500Medium",
                    color: "#1E40AF",
                  }}
                >
                  {currentNews.speaker.title}
                </Text>
              </View>
            </View>

            <Text
              style={{
                fontSize: 14,
                fontFamily: "NotoSansJP_500Medium",
                color: isDark ? "#FFFFFF" : "#000000",
                marginBottom: 8,
              }}
            >
              〈プロフィール〉
            </Text>
            <Text
              style={{
                fontSize: 14,
                fontFamily: "NotoSansJP_400Regular",
                color: isDark ? "#D1D5DB" : "#374151",
                lineHeight: 20,
              }}
            >
              {currentNews.speaker.profile}
            </Text>
          </View>

          {/* Contact Information */}
          <View
            style={{
              backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
              borderRadius: 12,
              padding: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontFamily: "NotoSansJP_700Bold",
                color: "#1E40AF",
                marginBottom: 16,
              }}
            >
              お問い合わせ
            </Text>

            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Mail size={20} color="#1E40AF" style={{ marginRight: 12 }} />
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_400Regular",
                  color: isDark ? "#D1D5DB" : "#374151",
                }}
              >
                {currentNews.contact.email}
              </Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Phone size={20} color="#1E40AF" style={{ marginRight: 12 }} />
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_400Regular",
                  color: isDark ? "#D1D5DB" : "#374151",
                }}
              >
                {currentNews.contact.phone}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
