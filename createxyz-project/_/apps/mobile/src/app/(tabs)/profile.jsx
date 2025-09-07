import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Pressable,
  Linking,
  useColorScheme,
} from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Building,
  User,
  FileText,
  MessageCircle,
} from "lucide-react-native";
import {
  useFonts,
  NotoSansJP_400Regular,
  NotoSansJP_500Medium,
  NotoSansJP_700Bold,
} from "@expo-google-fonts/noto-sans-jp";
import { useState } from "react";

export default function ContactScreen() {
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [showHeaderBorder, setShowHeaderBorder] = useState(false);

  const [fontsLoaded] = useFonts({
    NotoSansJP_400Regular,
    NotoSansJP_500Medium,
    NotoSansJP_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const handleScroll = (event) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    setShowHeaderBorder(scrollY > 0);
  };

  const handleCall = () => {
    Linking.openURL("tel:0198-62-2823");
  };

  const handleEmail = () => {
    Linking.openURL("mailto:info@tono-hs-alumni.jp");
  };

  const handleSubmit = () => {
    if (!name || !email || !subject || !message) {
      alert("すべての項目を入力してください。");
      return;
    }

    // In a real app, this would send the form data to a server
    alert("お問い合わせを送信いたしました。ありがとうございます。");
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const contactInfo = [
    {
      icon: Building,
      label: "住所",
      value: "〒０２８－０５２５\n岩手県遠野市六日町３－１７",
    },
    {
      icon: Phone,
      label: "電話番号",
      value: "０１９８－６２－２８２３",
      action: handleCall,
    },
    {
      icon: Phone,
      label: "FAX",
      value: "０１９８－６２－２８０５",
    },
    {
      icon: Mail,
      label: "メールアドレス",
      value: "info@tono-hs-alumni.jp",
      action: handleEmail,
    },
    {
      icon: Clock,
      label: "受付時間",
      value: "平日 9:00〜17:00\n（土日祝日除く）",
    },
  ];

  const quickContacts = [
    {
      title: "同窓会入会について",
      description: "同窓会への入会手続きやお申し込み",
      icon: User,
      color: "#1E40AF",
    },
    {
      title: "同窓会イベント・総会",
      description: "同窓会総会や各種イベントについて",
      icon: Building,
      color: "#059669",
    },
    {
      title: "会報誌・連絡先変更",
      description: "会報誌の送付や住所変更のお手続き",
      icon: FileText,
      color: "#7C3AED",
    },
    {
      title: "その他のお問い合わせ",
      description: "上記以外のご質問やご相談",
      icon: MessageCircle,
      color: "#DC2626",
    },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: isDark ? "#121212" : "#F5F2F0" }}>
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* Fixed Header */}
      <View
        style={{
          paddingTop: insets.top,
          paddingHorizontal: 20,
          paddingBottom: 16,
          backgroundColor: isDark ? "#121212" : "#F5F2F0",
          borderBottomWidth: showHeaderBorder ? 1 : 0,
          borderBottomColor: isDark ? "#333333" : "#E6E6E6",
          alignItems: "center",
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            paddingVertical: 16,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontFamily: "NotoSansJP_700Bold",
              color: "#1E40AF",
              letterSpacing: 0.5,
              textAlign: "center",
            }}
          >
            岩手県立遠野高等学校同窓会
          </Text>
        </View>
        <Text
          style={{
            fontSize: 16,
            fontFamily: "NotoSansJP_500Medium",
            color: isDark ? "#FFFFFF" : "#000000",
          }}
        >
          お問い合わせ
        </Text>
      </View>

      {/* Content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 100,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {/* Contact Information Section */}
        <View style={{ marginTop: 20, marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            同窓会事務局情報
          </Text>

          <View
            style={{
              backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
              borderRadius: 12,
              padding: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            {contactInfo.map((item, index) => (
              <Pressable
                key={index}
                onPress={item.action}
                style={({ pressed }) => ({
                  flexDirection: "row",
                  alignItems: "flex-start",
                  paddingVertical: 16,
                  borderBottomWidth: index < contactInfo.length - 1 ? 1 : 0,
                  borderBottomColor: isDark ? "#333333" : "#F3F4F6",
                  backgroundColor:
                    pressed && item.action
                      ? isDark
                        ? "#333333"
                        : "#F9FAFB"
                      : "transparent",
                  borderRadius: pressed && item.action ? 8 : 0,
                  marginHorizontal: pressed && item.action ? -8 : 0,
                  paddingHorizontal: pressed && item.action ? 8 : 0,
                })}
              >
                <item.icon
                  size={20}
                  color="#1E40AF"
                  style={{ marginRight: 16, marginTop: 2 }}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 14,
                      fontFamily: "NotoSansJP_500Medium",
                      color: isDark ? "#9CA3AF" : "#6B7280",
                      marginBottom: 4,
                    }}
                  >
                    {item.label}
                  </Text>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "NotoSansJP_400Regular",
                      color: item.action
                        ? "#1E40AF"
                        : isDark
                          ? "#FFFFFF"
                          : "#000000",
                      lineHeight: 24,
                    }}
                  >
                    {item.value}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Quick Contact Options */}
        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            お問い合わせ項目
          </Text>

          <View>
            {quickContacts.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                  flexDirection: "row",
                  alignItems: "center",
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: item.color,
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 16,
                  }}
                >
                  <item.icon size={24} color="#FFFFFF" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontFamily: "NotoSansJP_500Medium",
                      color: isDark ? "#FFFFFF" : "#000000",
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
                      lineHeight: 20,
                    }}
                  >
                    {item.description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Contact Form */}
        <View style={{ marginBottom: 32 }}>
          <Text
            style={{
              fontSize: 20,
              fontFamily: "NotoSansJP_700Bold",
              color: isDark ? "#FFFFFF" : "#000000",
              marginBottom: 16,
            }}
          >
            お問い合わせフォーム
          </Text>

          <View
            style={{
              backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
              borderRadius: 12,
              padding: 20,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.05,
              shadowRadius: 4,
              elevation: 2,
            }}
          >
            {/* Name Input */}
            <View style={{ marginBottom: 20 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: isDark ? "#FFFFFF" : "#000000",
                  marginBottom: 8,
                }}
              >
                お名前 <Text style={{ color: "#DC2626" }}>*</Text>
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: isDark ? "#374151" : "#D1D5DB",
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  fontFamily: "NotoSansJP_400Regular",
                  color: isDark ? "#FFFFFF" : "#000000",
                  backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
                }}
                placeholder="田中 太郎"
                placeholderTextColor={isDark ? "#6B7280" : "#9CA3AF"}
                value={name}
                onChangeText={setName}
              />
            </View>

            {/* Email Input */}
            <View style={{ marginBottom: 20 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: isDark ? "#FFFFFF" : "#000000",
                  marginBottom: 8,
                }}
              >
                メールアドレス <Text style={{ color: "#DC2626" }}>*</Text>
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: isDark ? "#374151" : "#D1D5DB",
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  fontFamily: "NotoSansJP_400Regular",
                  color: isDark ? "#FFFFFF" : "#000000",
                  backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
                }}
                placeholder="example@email.com"
                placeholderTextColor={isDark ? "#6B7280" : "#9CA3AF"}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Subject Input */}
            <View style={{ marginBottom: 20 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: isDark ? "#FFFFFF" : "#000000",
                  marginBottom: 8,
                }}
              >
                件名 <Text style={{ color: "#DC2626" }}>*</Text>
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: isDark ? "#374151" : "#D1D5DB",
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  fontFamily: "NotoSansJP_400Regular",
                  color: isDark ? "#FFFFFF" : "#000000",
                  backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
                }}
                placeholder="お問い合わせの件名を入力してください"
                placeholderTextColor={isDark ? "#6B7280" : "#9CA3AF"}
                value={subject}
                onChangeText={setSubject}
              />
            </View>

            {/* Message Input */}
            <View style={{ marginBottom: 24 }}>
              <Text
                style={{
                  fontSize: 14,
                  fontFamily: "NotoSansJP_500Medium",
                  color: isDark ? "#FFFFFF" : "#000000",
                  marginBottom: 8,
                }}
              >
                お問い合わせ内容 <Text style={{ color: "#DC2626" }}>*</Text>
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: isDark ? "#374151" : "#D1D5DB",
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  fontFamily: "NotoSansJP_400Regular",
                  color: isDark ? "#FFFFFF" : "#000000",
                  backgroundColor: isDark ? "#1E1E1E" : "#FFFFFF",
                  height: 120,
                  textAlignVertical: "top",
                }}
                placeholder="お問い合わせ内容をご記入ください"
                placeholderTextColor={isDark ? "#6B7280" : "#9CA3AF"}
                value={message}
                onChangeText={setMessage}
                multiline
              />
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={{
                backgroundColor: "#1E40AF",
                borderRadius: 8,
                padding: 16,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={handleSubmit}
            >
              <Send size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text
                style={{
                  fontSize: 16,
                  fontFamily: "NotoSansJP_500Medium",
                  color: "#FFFFFF",
                }}
              >
                送信する
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Notice */}
        <View
          style={{
            backgroundColor: isDark ? "#1E1E1E" : "#EFF6FF",
            borderRadius: 8,
            padding: 16,
            marginBottom: 20,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontFamily: "NotoSansJP_400Regular",
              color: isDark ? "#D1D5DB" : "#1E40AF",
              lineHeight: 20,
            }}
          >
            ※
            お問い合わせへの回答は、平日（月〜金）の営業時間内に行わせていただきます。
            お急ぎの場合は、お電話にてお問い合わせください。
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}
