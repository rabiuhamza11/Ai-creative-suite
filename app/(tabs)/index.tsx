import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";

interface ToolCard {
  id: string;
  name: string;
  icon: string;
  credits: number;
  description: string;
}

const TOOLS: ToolCard[] = [
  {
    id: "photo",
    name: "Photo Generator",
    icon: "image",
    credits: 10,
    description: "Generate AI images from text prompts",
  },
  {
    id: "pdf",
    name: "PDF Creator",
    icon: "document",
    credits: 5,
    description: "Create professional PDFs",
  },
  {
    id: "book",
    name: "Book Writer",
    icon: "book",
    credits: 20,
    description: "Write and publish books",
  },
  {
    id: "code",
    name: "Code Generator",
    icon: "code-slash",
    credits: 15,
    description: "Generate website & app code",
  },
  {
    id: "design",
    name: "Design Assistant",
    icon: "brush",
    credits: 12,
    description: "Create design mockups",
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();

  // Mock user data - will be replaced with actual auth
  const userCredits = 150;
  const userName = "Creative User";
  const recentProjects = [
    { id: "1", title: "Sunset Beach", type: "photo", date: "Today" },
    { id: "2", title: "Resume 2024", type: "pdf", date: "Yesterday" },
  ];

  const handleToolPress = (toolId: string) => {
    router.push(`/create`);
  };

  const handleUpgrade = () => {
    // Navigate to account tab
    router.push("/(tabs)/account");
  };

  const renderToolCard = ({ item }: { item: ToolCard }) => (
    <TouchableOpacity
      onPress={() => handleToolPress(item.id)}
      className="flex-1 bg-surface rounded-2xl p-4 m-2 border border-border active:opacity-70"
      style={{ minHeight: 140 }}
    >
      <View className="flex-1 justify-between">
        <View className="gap-2">
          <View className="w-10 h-10 bg-primary rounded-lg items-center justify-center">
            <Ionicons name={item.icon as any} size={20} color="white" />
          </View>
          <Text className="text-sm font-semibold text-foreground">{item.name}</Text>
          <Text className="text-xs text-muted">{item.description}</Text>
        </View>
        <View className="flex-row items-center gap-1">
          <Ionicons name="flash" size={14} color={colors.credits} />
          <Text className="text-xs font-medium text-credits">{item.credits} credits</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View className="bg-gradient-to-b from-primary to-primary/80 px-6 pt-6 pb-8">
          <View className="mb-4">
            <Text className="text-white text-sm font-medium opacity-90">Welcome back,</Text>
            <Text className="text-white text-2xl font-bold">{userName}</Text>
          </View>

          {/* Credits Widget */}
          <View className="bg-white/15 rounded-2xl p-4 backdrop-blur-sm border border-white/20">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-white/70 text-xs font-medium mb-1">Available Credits</Text>
                <View className="flex-row items-baseline gap-2">
                  <Text className="text-white text-3xl font-bold">{userCredits}</Text>
                  <Text className="text-white/60 text-sm">credits</Text>
                </View>
              </View>
              <TouchableOpacity
                onPress={handleUpgrade}
                className="bg-white/20 px-4 py-2 rounded-lg active:bg-white/30"
              >
                <Text className="text-white text-xs font-semibold">+ Buy</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View className="px-6 py-6 gap-6">
          {/* Recent Projects */}
          {recentProjects.length > 0 && (
            <View>
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-lg font-bold text-foreground">Recent Projects</Text>
                <TouchableOpacity
                onPress={() => router.push("/(tabs)/projects")}
              >    <Text className="text-primary text-sm font-semibold">View All</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={recentProjects}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View className="bg-surface rounded-xl p-4 mb-2 border border-border flex-row items-center justify-between">
                    <View className="flex-1">
                      <Text className="text-foreground font-semibold">{item.title}</Text>
                      <Text className="text-muted text-xs mt-1">{item.date}</Text>
                    </View>
                    <View className="bg-primary/10 px-3 py-1 rounded-full">
                      <Text className="text-primary text-xs font-medium capitalize">{item.type}</Text>
                    </View>
                  </View>
                )}
              />
            </View>
          )}

          {/* Tools Grid */}
          <View>
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-lg font-bold text-foreground">Create Something</Text>
            </View>
            <FlatList
              data={TOOLS}
              keyExtractor={(item) => item.id}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={{ justifyContent: "space-between" }}
              renderItem={renderToolCard}
              contentContainerStyle={{ gap: 4 }}
            />
          </View>

          {/* Upgrade CTA */}
          <TouchableOpacity
            onPress={handleUpgrade}
            className="bg-gradient-to-r from-premium to-secondary rounded-2xl p-6 items-center active:opacity-80"
          >
            <Text className="text-white text-sm font-semibold mb-1">Unlock Premium Features</Text>
            <Text className="text-white/80 text-xs">Get 500 credits/month with Pro plan</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
