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
  GraduationCap,
  Briefcase,
  TrendingUp,
  Users,
  Building,
  Heart,
  Globe,
  BookOpen,
  Award,
  Target
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";

export default function CareerGuidanceScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Career statistics
  const careerStats = [
    { id: 1, category: "大学進学", percentage: 92, count: "184名" },
    { id: 2, category: "海外大学", percentage: 8, count: "16名" },
    { id: 3, category: "就職", percentage: 5, count: "10名" },
  ];

  // University destinations
  const universityDestinations = [
    {
      id: 1,
      name: "東京大学",
      field: "文科・理科",
      students: 12,
      image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "早稲田大学",
      field: "文学・国際・商学",
      students: 24,
      image: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "慶應義塾大学",
      field: "文学・経済・法学",
      students: 18,
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      name: "上智大学",
      field: "外国語・国際教養",
      students: 15,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  // Career fields
  const careerFields = [
    {
      id: 1,
      title: "教育分野",
      description: "教師、研究者、教育関連企業",
      percentage: 25,
      icon: BookOpen,
      color: "#4F46E5",
    },
    {
      id: 2,
      title: "医療・福祉",
      description: "医師、看護師、社会福祉士",
      percentage: 20,
      icon: Heart,
      color: "#EF4444",
    },
    {
      id: 3,
      title: "国際関係",
      description: "外務省、国際機関、商社",
      percentage: 18,
      icon: Globe,
      color: "#10B981",
    },
    {
      id: 4,
      title: "企業経営・金融",
      description: "金融機関、コンサルティング",
      percentage: 15,
      icon: Briefcase,
      color: "#F59E0B",
    },
    {
      id: 5,
      title: "クリエイティブ",
      description: "メディア、デザイン、芸術",
      percentage: 12,
      icon: Award,
      color: "#8B5CF6",
    },
    {
      id: 6,
      title: "その他",
      description: "公務員、NPO、起業など",
      percentage: 10,
      icon: Target,
      color: "#6B7280",
    },
  ];

  // Support programs
  const supportPrograms = [
    {
      id: 1,
      title: "進路ガイダンス",
      description: "年4回開催される進路に関する講演会",
      frequency: "年4回",
      target: "全学年",
    },
    {
      id: 2,
      title: "個別進路相談",
      description: "担任・進路指導教員による個別面談",
      frequency: "随時",
      target: "希望者",
    },
    {
      id: 3,
      title: "大学説明会",
      description: "各大学の担当者による説明会",
      frequency: "月2回",
      target: "高校生",
    },
    {
      id: 4,
      title: "卒業生講演会",
      description: "様々な分野で活躍する卒業生による講演",
      frequency: "月1回",
      target: "全学年",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const renderUniversityCard = (university) => (
    <TouchableOpacity
      key={university.id}
      style={{
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        marginRight: 16,
        width: 240,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      <Image
        source={{ uri: university.image }}
        style={{
          width: "100%",
          height: 100,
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
            marginBottom: 4,
          }}
        >
          {university.name}
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_500Medium",
            color: "#1E40AF",
            marginBottom: 8,
          }}
        >
          {university.field}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Users size={16} color="#1E40AF" style={{ marginRight: 6 }} />
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_500Medium",
              color: "#1E40AF",
            }}
          >
            {university.students}名進学
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderCareerFieldCard = (field) => (
    <View
      key={field.id}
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
          backgroundColor: field.color,
          justifyContent: "center",
          alignItems: "center",
          marginRight: 16,
        }}
      >
        <field.icon size={24} color="#FFFFFF" />
      </View>
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 4 }}>
          <Text
            style={{
              fontSize: 16,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
            }}
          >
            {field.title}
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontFamily: "NotoSansJP_700Bold",
              color: field.color,
            }}
          >
            {field.percentage}%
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
          {field.description}
        </Text>
      </View>
    </View>
  );

  const renderSupportCard = (program) => (
    <View
      key={program.id}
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
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_700Bold",
            color: "#1E40AF",
          }}
        >
          {program.title}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text
            style={{
              fontSize: 12,
              fontFamily: "NotoSansJP_500Medium",
              color: isDark ? "#FFFFFF" : "#000000",
              backgroundColor: isDark ? "#374151" : "#F3F4F6",
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
              marginRight: 8,
            }}
          >
            {program.frequency}
          </Text>
          <Text
            style={{
              fontSize: 12,
              fontFamily: "NotoSansJP_500Medium",
              color: "#FFFFFF",
              backgroundColor: "#1E40AF",
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 6,
            }}
          >
            {program.target}
          </Text>
        </View>
      </View>
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_400Regular",
          color: isDark ? "#D1D5DB" : "#374151",
          lineHeight: 20,
        }}
      >
        {program.description}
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
          進路概要
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            marginTop: 8,
          }}
        >
          卒業生の進路実績とキャリアサポートのご紹介
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Career Statistics */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            進路実績（2024年3月卒業生）
          </Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            {careerStats.map((stat) => (
              <View
                key={stat.id}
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
                  {stat.percentage}%
                </Text>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: "NotoSansJP_500Medium",
                    color: isDark ? "#FFFFFF" : "#000000",
                    marginBottom: 2,
                  }}
                >
                  {stat.category}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: "NotoSansJP_400Regular",
                    color: isDark ? "#9CA3AF" : "#6B7280",
                  }}
                >
                  {stat.count}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* University Destinations */}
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
              主な進学先
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 4 }}
          >
            {universityDestinations.map(renderUniversityCard)}
          </ScrollView>
        </View>

        {/* Career Fields */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            卒業生の活躍分野
          </Text>
          {careerFields.map(renderCareerFieldCard)}
        </View>

        {/* Support Programs */}
        <View style={{ paddingHorizontal: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            進路サポート
          </Text>
          {supportPrograms.map(renderSupportCard)}
        </View>

        {/* Contact Information */}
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
            進路指導部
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
            進路に関するご相談は随時承っております。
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
            TEL: ０１９８－６２－２８２３（進路指導部直通）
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