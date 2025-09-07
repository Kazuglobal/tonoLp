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
  Music, 
  Palette, 
  Trophy,
  BookOpen,
  Mic,
  Camera,
  Users,
  Calendar,
  Medal,
  Star
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";

export default function ClubActivitiesScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Club categories
  const clubCategories = [
    { id: 1, name: "文化系", count: 18 },
    { id: 2, name: "運動系", count: 12 },
    { id: 3, name: "学術系", count: 8 },
  ];

  // Recent club activities
  const recentActivities = [
    {
      id: 1,
      clubName: "合唱部",
      title: "春季コンサート開催",
      date: "2024年3月20日",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      achievement: "観客動員数300名",
      description: "3年ぶりに一般公開での春季コンサートを開催。美しいハーモニーが会場を包みました。",
    },
    {
      id: 2,
      clubName: "テニス部",
      title: "都大会準優勝",
      date: "2024年3月15日",
      image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      achievement: "東京都大会準優勝",
      description: "激戦を勝ち抜き、東京都大会で準優勝という素晴らしい成績を収めました。",
    },
    {
      id: 3,
      clubName: "美術部",
      title: "作品展示会開催",
      date: "2024年3月10日",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      achievement: "40作品を展示",
      description: "生徒たちの創造性あふれる作品を一堂に展示。多くの来場者に感動を与えました。",
    },
    {
      id: 4,
      clubName: "演劇部",
      title: "春季公演「桜の園」",
      date: "2024年3月5日",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      achievement: "2日間完売御礼",
      description: "チェーホフの名作を現代風にアレンジした感動的な舞台を披露しました。",
    },
  ];

  // Club achievements
  const achievements = [
    {
      id: 1,
      club: "バスケットボール部",
      achievement: "関東大会出場",
      level: "関東大会",
      icon: Trophy,
      color: "#FFD700",
    },
    {
      id: 2,
      club: "文芸部",
      achievement: "全国コンクール入賞",
      level: "全国大会",
      icon: Medal,
      color: "#C0C0C0",
    },
    {
      id: 3,
      club: "吹奏楽部",
      achievement: "東京都コンクール金賞",
      level: "都大会",
      icon: Star,
      color: "#CD7F32",
    },
    {
      id: 4,
      club: "茶道部",
      achievement: "文化祭最優秀賞",
      level: "校内大会",
      icon: Trophy,
      color: "#FFD700",
    },
  ];

  // Featured clubs
  const featuredClubs = [
    {
      id: 1,
      name: "音楽部",
      category: "文化系",
      members: 25,
      icon: Music,
      description: "ピアノ、バイオリン、声楽など様々なジャンルで音楽を追求しています。",
      recentActivity: "定期演奏会で多くの観客を魅了",
    },
    {
      id: 2,
      name: "写真部",
      category: "文化系",
      members: 18,
      icon: Camera,
      description: "校内外での撮影活動を通じて、美しい瞬間を切り取っています。",
      recentActivity: "写真コンテストで3名が入賞",
    },
    {
      id: 3,
      name: "ディベート部",
      category: "学術系",
      members: 15,
      icon: Mic,
      description: "論理的思考力と表現力を磨き、様々な社会問題について議論しています。",
      recentActivity: "全国大会出場決定",
    },
    {
      id: 4,
      name: "書道部",
      category: "文化系",
      members: 20,
      icon: Palette,
      description: "伝統的な書道から現代的な表現まで、幅広く書の美を探求しています。",
      recentActivity: "書道展で団体優秀賞受賞",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const renderActivityCard = (activity) => (
    <TouchableOpacity
      key={activity.id}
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
        source={{ uri: activity.image }}
        style={{
          width: "100%",
          height: 120,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
        contentFit="cover"
      />
      <View style={{ padding: 16 }}>
        <View
          style={{
            backgroundColor: "#1E40AF",
            paddingHorizontal: 8,
            paddingVertical: 4,
            borderRadius: 6,
            alignSelf: "flex-start",
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              fontSize: 12,
              fontFamily: "NotoSansJP_500Medium",
              color: "#FFFFFF",
            }}
          >
            {activity.clubName}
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
          {activity.title}
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_500Medium",
            color: "#1E40AF",
            marginBottom: 6,
          }}
        >
          {activity.achievement}
        </Text>
        <Text
          style={{
            fontSize: 13,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            lineHeight: 18,
            marginBottom: 8,
          }}
        >
          {activity.description}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Calendar size={14} color="#1E40AF" style={{ marginRight: 6 }} />
          <Text
            style={{
              fontSize: 12,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#9CA3AF" : "#6B7280",
            }}
          >
            {activity.date}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderAchievementCard = (achievement) => (
    <View
      key={achievement.id}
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
          backgroundColor: achievement.color,
          justifyContent: "center",
          alignItems: "center",
          marginRight: 16,
        }}
      >
        <achievement.icon size={24} color="#FFFFFF" />
      </View>
      <View style={{ flex: 1 }}>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_700Bold",
            color: isDark ? "#FFFFFF" : "#000000",
            marginBottom: 4,
          }}
        >
          {achievement.club}
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_500Medium",
            color: "#1E40AF",
            marginBottom: 2,
          }}
        >
          {achievement.achievement}
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
          }}
        >
          {achievement.level}
        </Text>
      </View>
    </View>
  );

  const renderClubCard = (club) => (
    <View
      key={club.id}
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
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 20,
            backgroundColor: "#1E40AF",
            justifyContent: "center",
            alignItems: "center",
            marginRight: 12,
          }}
        >
          <club.icon size={20} color="#FFFFFF" />
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 18,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
            }}
          >
            {club.name}
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 2 }}>
            <Text
              style={{
                fontSize: 14,
                fontFamily: "NotoSansJP_500Medium",
                color: "#1E40AF",
                marginRight: 12,
              }}
            >
              {club.category}
            </Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Users size={14} color="#1E40AF" style={{ marginRight: 4 }} />
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: "#1E40AF",
                }}
              >
                {club.members}名
              </Text>
            </View>
          </View>
        </View>
      </View>
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_400Regular",
          color: isDark ? "#D1D5DB" : "#374151",
          lineHeight: 20,
          marginBottom: 8,
        }}
      >
        {club.description}
      </Text>
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_500Medium",
          color: "#1E40AF",
        }}
      >
        最近の活動：{club.recentActivity}
      </Text>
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
          部活動報告
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            marginTop: 8,
          }}
        >
          生徒たちの活発な部活動の様子をお伝えします
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Club Categories Stats */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            部活動概要
          </Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            {clubCategories.map((category) => (
              <View
                key={category.id}
                style={{
                  backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
                  borderRadius: 12,
                  padding: 16,
                  flex: 1,
                  marginHorizontal: 4,
                  alignItems: "center",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 3,
                }}
              >
                <Text
                  style={{
                    fontSize: 24,
                    fontFamily: "NotoSansJP_700Bold",
                    color: "#1E40AF",
                    marginBottom: 4,
                  }}
                >
                  {category.count}
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_500Medium",
                    color: isDark ? "#FFFFFF" : "#000000",
                  }}
                >
                  {category.name}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Activities Section */}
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
              最近の活動
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 4 }}
          >
            {recentActivities.map(renderActivityCard)}
          </ScrollView>
        </View>

        {/* Achievements Section */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            主な成績・受賞
          </Text>
          {achievements.map(renderAchievementCard)}
        </View>

        {/* Featured Clubs Section */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            注目の部活動
          </Text>
          {featuredClubs.map(renderClubCard)}
        </View>
      </ScrollView>
    </View>
  );
}