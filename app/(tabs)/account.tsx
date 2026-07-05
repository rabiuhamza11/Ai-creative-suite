import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";

interface MenuItem {
  id: string;
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
}

const ACCOUNT_MENU: MenuItem[] = [
  { id: "profile", icon: "person", label: "Profile" },
  { id: "subscription", icon: "star", label: "Subscription", value: "Free Plan" },
  { id: "billing", icon: "card", label: "Billing History" },
  { id: "settings", icon: "settings", label: "Settings" },
  { id: "support", icon: "help-circle", label: "Help & Support" },
];

export default function AccountScreen() {
  const colors = useColors();

  // Mock user data
  const user = {
    name: "Creative User",
    email: "user@example.com",
    avatar: "👨‍🎨",
    credits: 150,
    subscription: "Free Plan",
  };

  const renderMenuItem = ({ item }: { item: MenuItem }) => (
    <TouchableOpacity
      className="bg-surface rounded-xl p-4 mb-2 border border-border flex-row items-center justify-between active:opacity-70"
      onPress={item.onPress}
    >
      <View className="flex-row items-center gap-4 flex-1">
        <View className="w-10 h-10 bg-primary/10 rounded-lg items-center justify-center">
          <Ionicons name={item.icon as any} size={20} color={colors.primary} />
        </View>
        <Text className="text-foreground font-medium">{item.label}</Text>
      </View>
      <View className="flex-row items-center gap-2">
        {item.value && <Text className="text-muted text-sm">{item.value}</Text>}
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="bg-gradient-to-b from-primary to-primary/80 px-6 pt-6 pb-8">
          <Text className="text-white text-3xl font-bold mb-2">Account</Text>
          <Text className="text-white/70 text-sm">Manage your profile and settings</Text>
        </View>

        {/* User Card */}
        <View className="px-6 pt-6 pb-4">
          <View className="bg-surface rounded-2xl p-6 border border-border">
            <View className="flex-row items-center gap-4 mb-4">
              <View className="w-16 h-16 bg-primary/10 rounded-full items-center justify-center">
                <Text className="text-3xl">{user.avatar}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-bold text-foreground">{user.name}</Text>
                <Text className="text-muted text-sm">{user.email}</Text>
              </View>
            </View>

            {/* Credits Widget */}
            <View className="bg-gradient-to-r from-credits/10 to-primary/10 rounded-xl p-4 flex-row items-center justify-between border border-credits/20">
              <View>
                <Text className="text-muted text-xs font-medium mb-1">Available Credits</Text>
                <View className="flex-row items-baseline gap-2">
                  <Text className="text-2xl font-bold text-foreground">{user.credits}</Text>
                  <Text className="text-muted text-sm">credits</Text>
                </View>
              </View>
              <TouchableOpacity className="bg-credits px-4 py-2 rounded-lg active:opacity-80">
                <Text className="text-white text-xs font-semibold">Buy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Menu Items */}
        <View className="px-6 py-6">
          <Text className="text-muted text-xs font-semibold uppercase mb-3">Account Settings</Text>
          <FlatList
            data={ACCOUNT_MENU}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={renderMenuItem}
            contentContainerStyle={{ gap: 4 }}
          />
        </View>

        {/* Subscription Section */}
        <View className="px-6 py-4">
          <TouchableOpacity className="bg-gradient-to-r from-premium to-secondary rounded-2xl p-6 active:opacity-80">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white font-bold mb-1">Upgrade to Pro</Text>
                <Text className="text-white/80 text-sm">500 credits/month + priority support</Text>
              </View>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View className="px-6 py-6">
          <TouchableOpacity className="bg-error/10 border border-error rounded-xl p-4 items-center active:opacity-70">
            <Text className="text-error font-semibold">Logout</Text>
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View className="px-6 py-6 items-center">
          <Text className="text-muted text-xs">AI Creative Suite v1.0.0</Text>
          <Text className="text-muted text-xs mt-2">© 2024 All rights reserved</Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
