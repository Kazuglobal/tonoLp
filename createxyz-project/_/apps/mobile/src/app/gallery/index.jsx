import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  Dimensions,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import { 
  ChevronLeft, 
  Camera,
  Calendar,
  Users,
  Heart,
  Award,
  BookOpen,
  Music,
  Palette
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";
import { useState } from "react";

const { width } = Dimensions.get('window');
const imageWidth = (width - 60) / 2; // Accounting for padding and spacing

export default function GalleryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [selectedCategory, setSelectedCategory] = useState("all");

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Gallery categories
  const categories = [
    { id: "all", name: "すべて", count: 48 },
    { id: "events", name: "学校行事", count: 18 },
    { id: "daily", name: "日常風景", count: 15 },
    { id: "history", name: "歴史写真", count: 8 },
    { id: "graduation", name: "卒業式", count: 7 },
  ];

  // Featured albums
  const featuredAlbums = [
    {
      id: 1,
      title: "2024年楓園祭",
      date: "2024年5月18-19日",
      photoCount: 85,
      category: "events",
      coverImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      title: "2024年卒業式",
      date: "2024年3月15日",
      photoCount: 120,
      category: "graduation",
      coverImage: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      title: "春季コンサート",
      date: "2024年3月20日",
      photoCount: 45,
      category: "events",
      coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  // Gallery photos
  const galleryPhotos = [
    {
      id: 1,
      title: "楓園祭開会式",
      date: "2024年5月18日",
      category: "events",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      title: "校舎中庭の桜",
      date: "2024年4月5日",
      category: "daily",
      image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      title: "図書館での読書風景",
      date: "2024年3月25日",
      category: "daily",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      title: "創立当時の校舎",
      date: "1950年代",
      category: "history",
      image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 5,
      title: "合唱部定期演奏会",
      date: "2024年3月10日",
      category: "events",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 6,
      title: "美術部作品展",
      date: "2024年2月28日",
      category: "events",
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 7,
      title: "中学部入学式",
      date: "2024年4月8日",
      category: "events",
      image: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 8,
      title: "高等部卒業式",
      date: "2024年3月15日",
      category: "graduation",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 9,
      title: "体育祭での応援",
      date: "2023年10月15日",
      category: "events",
      image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 10,
      title: "クリスマス礼拝",
      date: "2023年12月20日",
      category: "events",
      image: "https://images.unsplash.com/photo-1549057446-9f5c6ac91a04?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 11,
      title: "授業風景（英語）",
      date: "2024年2月15日",
      category: "daily",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 12,
      title: "創立70周年記念式典",
      date: "1954年",
      category: "history",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    },
  ];

  if (!fontsLoaded) {
    return null;
  }

  const filteredPhotos = selectedCategory === "all" 
    ? galleryPhotos 
    : galleryPhotos.filter(photo => photo.category === selectedCategory);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "events":
        return Calendar;
      case "daily":
        return Camera;
      case "history":
        return BookOpen;
      case "graduation":
        return Award;
      default:
        return Camera;
    }
  };

  const renderAlbumCard = (album) => (
    <TouchableOpacity
      key={album.id}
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
        source={{ uri: album.coverImage }}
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
            marginBottom: 4,
          }}
        >
          {album.title}
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            marginBottom: 8,
          }}
        >
          {album.date}
        </Text>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Camera size={16} color="#6A003A" style={{ marginRight: 6 }} />
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_500Medium",
              color: "#6A003A",
            }}
          >
            {album.photoCount}枚
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderPhotoItem = (photo, index) => (
    <TouchableOpacity
      key={photo.id}
      style={{
        width: imageWidth,
        marginBottom: 16,
        marginRight: index % 2 === 0 ? 16 : 0,
      }}
    >
      <Image
        source={{ uri: photo.image }}
        style={{
          width: "100%",
          height: imageWidth * 0.8,
          borderRadius: 8,
        }}
        contentFit="cover"
      />
      <View style={{ padding: 8 }}>
        <Text
          style={{
            fontSize: 14,
            fontFamily: "NotoSansJP_500Medium",
            color: isDark ? "#FFFFFF" : "#000000",
            marginBottom: 4,
          }}
        >
          {photo.title}
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
          }}
        >
          {photo.date}
        </Text>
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
          ギャラリー
        </Text>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_400Regular",
            color: isDark ? "#9CA3AF" : "#6B7280",
            marginTop: 8,
          }}
        >
          学院の歴史と日常の美しい瞬間をご覧ください
        </Text>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Albums */}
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
              注目のアルバム
            </Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, paddingRight: 4 }}
          >
            {featuredAlbums.map(renderAlbumCard)}
          </ScrollView>
        </View>

        {/* Category Filter */}
        <View style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            カテゴリー別写真
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingRight: 20 }}
          >
            {categories.map((category) => {
              const IconComponent = getCategoryIcon(category.id);
              const isSelected = selectedCategory === category.id;
              return (
                <TouchableOpacity
                  key={category.id}
                  style={{
                    backgroundColor: isSelected ? "#6A003A" : (isDark ? "#1E1E1E" : "#FFFFFF"),
                    borderRadius: 20,
                    paddingHorizontal: 16,
                    paddingVertical: 8,
                    marginRight: 12,
                    flexDirection: "row",
                    alignItems: "center",
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                  }}
                  onPress={() => setSelectedCategory(category.id)}
                >
                  <IconComponent 
                    size={16} 
                    color={isSelected ? "#FFFFFF" : "#6A003A"} 
                    style={{ marginRight: 6 }} 
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: "NotoSansJP_500Medium",
                      color: isSelected ? "#FFFFFF" : (isDark ? "#FFFFFF" : "#000000"),
                      marginRight: 6,
                    }}
                  >
                    {category.name}
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      fontFamily: "NotoSansJP_400Regular",
                      color: isSelected ? "#FFFFFF" : "#6A003A",
                    }}
                  >
                    ({category.count})
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Photo Grid */}
        <View style={{ paddingHorizontal: 20 }}>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            {filteredPhotos.map((photo, index) => renderPhotoItem(photo, index))}
          </View>
        </View>

        {/* Stats Section */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 32,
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
              color: "#6A003A",
              marginBottom: 16,
            }}
          >
            ギャラリー統計
          </Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 24,
                  fontFamily: "NotoSansJP_700Bold",
                  color: "#6A003A",
                  marginBottom: 4,
                }}
              >
                1,250
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: isDark ? "#FFFFFF" : "#000000",
                }}
              >
                総写真数
              </Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 24,
                  fontFamily: "NotoSansJP_700Bold",
                  color: "#6A003A",
                  marginBottom: 4,
                }}
              >
                75
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: isDark ? "#FFFFFF" : "#000000",
                }}
              >
                アルバム数
              </Text>
            </View>
            <View style={{ alignItems: "center" }}>
              <Text
                style={{
                  fontSize: 24,
                  fontFamily: "NotoSansJP_700Bold",
                  color: "#6A003A",
                  marginBottom: 4,
                }}
              >
                25
              </Text>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: isDark ? "#FFFFFF" : "#000000",
                }}
              >
                年間追加
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}