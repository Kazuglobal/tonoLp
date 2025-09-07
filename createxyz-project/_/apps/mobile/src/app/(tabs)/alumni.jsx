import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  useColorScheme,
  Animated,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  ChevronDown,
  ChevronUp,
  Search,
  MapPin,
  Briefcase,
  ChevronRight,
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";
import { useState, useRef } from "react";

export default function AlumniScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [activeTab, setActiveTab] = useState("careers");
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");
  const accordionHeight = useRef(new Animated.Value(0)).current;

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  // Sample alumni data
  const alumniProfiles = [
    {
      id: 1,
      name: "田中 美咲",
      department: "文学部",
      jobType: "経営者",
      company: "株式会社テックイノベーション",
      catchphrase: "テクノロジーで社会を変える",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
      id: 2,
      name: "佐藤 恵子",
      department: "社会学部",
      jobType: "医師",
      company: "東京大学病院",
      catchphrase: "患者さんに寄り添う医療を",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
      id: 3,
      name: "山田 裕子",
      department: "文学部",
      jobType: "作家",
      company: "フリーランス",
      catchphrase: "言葉の力で心を動かす",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
    {
      id: 4,
      name: "鈴木 明美",
      department: "経済学部",
      jobType: "弁護士",
      company: "法律事務所パートナー",
      catchphrase: "正義を追求し続ける",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80",
    },
  ];

  const departments = ["文学部", "社会学部", "経済学部", "人間科学部"];
  const jobTypes = ["経営者", "医師", "作家", "弁護士", "教育者", "研究者"];

  const toggleAccordion = () => {
    const toValue = isAccordionOpen ? 0 : 280;
    Animated.timing(accordionHeight, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setIsAccordionOpen(!isAccordionOpen);
  };

  const handleFilter = () => {
    // Filter logic would be implemented here
    toggleAccordion();
  };

  if (!fontsLoaded) {
    return null;
  }

  const filteredAlumni = alumniProfiles.filter((alumni) => {
    const departmentMatch = !selectedDepartment || alumni.department === selectedDepartment;
    const jobTypeMatch = !selectedJobType || alumni.jobType === selectedJobType;
    return departmentMatch && jobTypeMatch;
  });

  const renderAlumniCard = (alumni) => (
    <TouchableOpacity
      key={alumni.id}
      style={{
        width: "48%",
        backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}
      onPress={() => router.push(`/alumni/${alumni.id}`)}
    >
      <Image
        source={{ uri: alumni.image }}
        style={{
          width: "100%",
          height: 120,
          borderRadius: 8,
          marginBottom: 12,
        }}
        contentFit="cover"
      />
      <Text
        style={{
          fontSize: 14,
          fontFamily: "NotoSansJP_500Medium",
          color: "#6A003A",
          marginBottom: 4,
        }}
      >
        {alumni.catchphrase}
      </Text>
      <Text
        style={{
          fontSize: 16,
          fontFamily: "NotoSansJP_700Bold",
          color: isDark ? "#FFFFFF" : "#000000",
          marginBottom: 4,
        }}
      >
        {alumni.name}
      </Text>
      <Text
        style={{
          fontSize: 12,
          fontFamily: "NotoSansJP_400Regular",
          color: isDark ? "#9CA3AF" : "#6B7280",
          marginBottom: 2,
        }}
      >
        {alumni.department}
      </Text>
      <Text
        style={{
          fontSize: 12,
          fontFamily: "NotoSansJP_400Regular",
          color: isDark ? "#9CA3AF" : "#6B7280",
        }}
      >
        {alumni.jobType} • {alumni.company}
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
      </View>

      {/* Tab Header */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
          marginHorizontal: 20,
          borderRadius: 12,
          padding: 4,
          marginBottom: 20,
        }}
      >
        {[
          { key: "mall", label: "Maple Mall" },
          { key: "careers", label: "卒業生キャリア紹介" },
          { key: "association", label: "東洋英和楓の会" },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={{
              flex: 1,
              paddingVertical: 12,
              paddingHorizontal: 16,
              borderRadius: 8,
              backgroundColor: activeTab === tab.key ? "#6A003A" : "transparent",
            }}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text
              style={{
                fontSize: 14,
                fontFamily: "NotoSansJP_500Medium",
                color: activeTab === tab.key ? "#FFFFFF" : (isDark ? "#9CA3AF" : "#6B7280"),
                textAlign: "center",
              }}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "careers" && (
          <>
            {/* Accordion Search */}
            <View
              style={{
                backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
                borderRadius: 12,
                marginBottom: 24,
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 3,
              }}
            >
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: 16,
                }}
                onPress={toggleAccordion}
              >
                <Text
                  style={{
                    fontSize: 16,
                    fontFamily: "NotoSansJP_500Medium",
                    color: isDark ? "#FFFFFF" : "#000000",
                  }}
                >
                  卒業部門や職種から探す
                </Text>
                {isAccordionOpen ? (
                  <ChevronUp size={20} color={isDark ? "#FFFFFF" : "#000000"} />
                ) : (
                  <ChevronDown size={20} color={isDark ? "#FFFFFF" : "#000000"} />
                )}
              </TouchableOpacity>
              
              <Animated.View
                style={{
                  height: accordionHeight,
                  overflow: "hidden",
                }}
              >
                <View style={{ padding: 16, paddingTop: 0 }}>
                  {/* Department Selection */}
                  <View style={{ marginBottom: 20 }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: "NotoSansJP_500Medium",
                        color: isDark ? "#FFFFFF" : "#000000",
                        marginBottom: 12,
                      }}
                    >
                      卒業部門
                    </Text>
                    <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                      {departments.map((dept) => (
                        <TouchableOpacity
                          key={dept}
                          style={{
                            paddingHorizontal: 16,
                            paddingVertical: 8,
                            borderRadius: 20,
                            backgroundColor: selectedDepartment === dept ? "#6A003A" : (isDark ? "#333333" : "#E5E7EB"),
                            marginRight: 8,
                            marginBottom: 8,
                          }}
                          onPress={() => setSelectedDepartment(selectedDepartment === dept ? "" : dept)}
                        >
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: "NotoSansJP_400Regular",
                              color: selectedDepartment === dept ? "#FFFFFF" : (isDark ? "#FFFFFF" : "#374151"),
                            }}
                          >
                            {dept}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* Job Type Selection */}
                  <View style={{ marginBottom: 20 }}>
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: "NotoSansJP_500Medium",
                        color: isDark ? "#FFFFFF" : "#000000",
                        marginBottom: 12,
                      }}
                    >
                      職種
                    </Text>
                    <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
                      {jobTypes.map((job) => (
                        <TouchableOpacity
                          key={job}
                          style={{
                            paddingHorizontal: 16,
                            paddingVertical: 8,
                            borderRadius: 20,
                            backgroundColor: selectedJobType === job ? "#6A003A" : (isDark ? "#333333" : "#E5E7EB"),
                            marginRight: 8,
                            marginBottom: 8,
                          }}
                          onPress={() => setSelectedJobType(selectedJobType === job ? "" : job)}
                        >
                          <Text
                            style={{
                              fontSize: 12,
                              fontFamily: "NotoSansJP_400Regular",
                              color: selectedJobType === job ? "#FFFFFF" : (isDark ? "#FFFFFF" : "#374151"),
                            }}
                          >
                            {job}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>

                  {/* Filter Button */}
                  <TouchableOpacity
                    style={{
                      backgroundColor: "#6A003A",
                      borderRadius: 8,
                      paddingVertical: 12,
                      alignItems: "center",
                    }}
                    onPress={handleFilter}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontFamily: "NotoSansJP_500Medium",
                        color: "#FFFFFF",
                      }}
                    >
                      絞り込む
                    </Text>
                  </TouchableOpacity>
                </View>
              </Animated.View>
            </View>

            {/* Alumni Grid */}
            <View
              style={{
                flexDirection: "row",
                flexWrap: "wrap",
                justifyContent: "space-between",
              }}
            >
              {filteredAlumni.map(renderAlumniCard)}
            </View>
          </>
        )}

        {activeTab === "mall" && (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 60,
            }}
          >
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: isDark ? "#1E1E1E" : "#F8F9FA",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <MapPin size={32} color={isDark ? "#6B7280" : "#9CA3AF"} />
            </View>
            <Text
              style={{
                fontSize: 20,
                fontFamily: "NotoSansJP_700Bold",
                color: isDark ? "#FFFFFF" : "#000000",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              Maple Mall
            </Text>
            <Text
              style={{
                fontSize: 16,
                fontFamily: "NotoSansJP_400Regular",
                color: isDark ? "#9CA3AF" : "#6B7280",
                textAlign: "center",
                lineHeight: 24,
                paddingHorizontal: 40,
              }}
            >
              卒業生が経営する店舗情報を探索できます
            </Text>
          </View>
        )}

        {activeTab === "association" && (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              paddingVertical: 60,
            }}
          >
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: isDark ? "#1E1E1E" : "#F8F9FA",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 24,
              }}
            >
              <Briefcase size={32} color={isDark ? "#6B7280" : "#9CA3AF"} />
            </View>
            <Text
              style={{
                fontSize: 20,
                fontFamily: "NotoSansJP_700Bold",
                color: isDark ? "#FFFFFF" : "#000000",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              東洋英和楓の会
            </Text>
            <Text
              style={{
                fontSize: 16,
                fontFamily: "NotoSansJP_400Regular",
                color: isDark ? "#9CA3AF" : "#6B7280",
                textAlign: "center",
                lineHeight: 24,
                paddingHorizontal: 40,
              }}
            >
              同窓会の詳細情報とイベント案内
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}