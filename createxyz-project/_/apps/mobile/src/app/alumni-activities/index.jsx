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
  ChevronLeft,
  Calendar,
  MapPin,
  Users,
  Globe,
  Heart,
  Award,
  ChevronRight,
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";

export default function AlumniActivitiesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Upcoming events data
  const upcomingEvents = [
    {
      id: 1,
      title: "2024年度同窓会総会",
      date: "2024年4月15日",
      time: "14:00-17:00",
      location: "カートメルホール",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      title: "春季コンサート",
      date: "2024年5月10日",
      time: "19:00-21:00",
      location: "大講堂",
      image:
        "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      title: "地域支部総会（関西）",
      date: "2024年5月25日",
      time: "15:00-18:00",
      location: "大阪支部会館",
      image:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  // Regional branches data
  const regionalBranches = [
    {
      id: 1,
      name: "関東支部",
      members: 850,
      leader: "田中 美智子",
      activities: "月例会、親睦会、講演会",
    },
    {
      id: 2,
      name: "関西支部",
      members: 320,
      leader: "山田 花子",
      activities: "年次総会、ボランティア活動",
    },
    {
      id: 3,
      name: "東海支部",
      members: 180,
      leader: "佐藤 恵子",
      activities: "文化活動、地域貢献活動",
    },
    {
      id: 4,
      name: "九州支部",
      members: 120,
      leader: "鈴木 由美",
      activities: "定期交流会、チャリティー活動",
    },
  ];

  // Annual activities data
  const annualActivities = [
    {
      id: 1,
      title: "同窓会総会",
      period: "毎年4月",
      description: "年次報告、役員選出、記念講演会を開催",
      icon: Users,
    },
    {
      id: 2,
      title: "楓園祭参加",
      period: "毎年5月",
      description: "母校の学園祭にて展示・模擬店運営",
      icon: Heart,
    },
    {
      id: 3,
      title: "奨学金授与式",
      period: "毎年7月",
      description: "後輩への奨学金支援活動",
      icon: Award,
    },
    {
      id: 4,
      title: "海外支部訪問",
      period: "隔年開催",
      description: "海外在住卒業生との交流会",
      icon: Globe,
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const renderEventCard = (event) => (
    <TouchableOpacity
      key={event.id}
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
    >
      <Image
        source={{ uri: event.image }}
        style={{
          width: "100%",
          height: 120,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
        contentFit="cover"
      />
      <View style={{ padding: 16 }}>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_700Bold",
            color: isDark ? "#FFFFFF" : "#000000",
            lineHeight: 22,
            marginBottom: 8,
          }}
        >
          {event.title}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 4,
          }}
        >
          <Calendar size={16} color="#1E40AF" style={{ marginRight: 8 }} />
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_500Medium",
              color: isDark ? "#D1D5DB" : "#374151",
            }}
          >
            {event.date} {event.time}
          </Text>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <MapPin size={16} color="#1E40AF" style={{ marginRight: 8 }} />
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#9CA3AF" : "#6B7280",
            }}
          >
            {event.location}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderBranchCard = (branch) => (
    <View
      key={branch.id}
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
          justifyContent: "space-between",
          marginBottom: 8,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontFamily: "NotoSansJP_700Bold",
            color: "#1E40AF",
          }}
        >
          {branch.name}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Users size={16} color="#1E40AF" style={{ marginRight: 4 }} />
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_500Medium",
              color: "#1E40AF",
            }}
          >
            {branch.members}名
          </Text>
        </View>
      </View>
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_500Medium",
          color: isDark ? "#FFFFFF" : "#000000",
          marginBottom: 4,
        }}
      >
        支部長：{branch.leader}
      </Text>
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_400Regular",
          color: isDark ? "#9CA3AF" : "#6B7280",
          lineHeight: 20,
        }}
      >
        主な活動：{branch.activities}
      </Text>
    </View>
  );

  const renderActivityCard = (activity) => (
    <View
      key={activity.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <View
        style={{
          width: 50,
          height: 50,
          borderRadius: 25,
          backgroundColor: "#1E40AF",
          justifyContent: "center",
          alignItems: "center",
          marginRight: 16,
        }}
      >
        <activity.icon size={24} color="#FFFFFF" />
      </View>
      <View style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 4,
          }}
        >
          <Text
            style={{
              fontSize: 16,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
            }}
          >
            {activity.title}
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_500Medium",
              color: "#1E40AF",
            }}
          >
            {activity.period}
          </Text>
        </View>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            lineHeight: 20,
          }}
        >
          {activity.description}
        </Text>
      </View>
    </View>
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
              color: "#1E40AF",
              letterSpacing: 1,
            }}
          >
            岩手県立遠野高等学校同窓会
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
          同窓会活動
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            marginTop: 8,
          }}
        >
          卒業生の皆様との絆を深める活動をご紹介します
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Upcoming Events Section */}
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
              今後のイベント
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 4 }}
          >
            {upcomingEvents.map(renderEventCard)}
          </ScrollView>
        </View>

        {/* Annual Activities Section */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            年間活動
          </Text>
          {annualActivities.map(renderActivityCard)}
        </View>

        {/* Regional Branches Section */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            地域支部
          </Text>
          {regionalBranches.map(renderBranchCard)}
        </View>

        {/* Contact Section */}
        <View
          style={{
            marginHorizontal: 20,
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
              marginBottom: 12,
            }}
          >
            同窓会事務局
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#D1D5DB" : "#374151",
              lineHeight: 20,
              marginBottom: 8,
            }}
          >
            〒０２８－０５２５ 岩手県遠野市六日町３－１７
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#D1D5DB" : "#374151",
              lineHeight: 20,
              marginBottom: 8,
            }}
          >
            TEL: ０１９８－６２－２８２３
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#D1D5DB" : "#374151",
              lineHeight: 20,
            }}
          >
            Email: info@tono-hs-alumni.jp
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
