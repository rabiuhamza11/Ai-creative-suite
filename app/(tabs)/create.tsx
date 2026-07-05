import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";

interface GeneratorTool {
  id: string;
  name: string;
  icon: string;
  credits: number;
  description: string;
  color: string;
}

const GENERATORS: GeneratorTool[] = [
  {
    id: "photo",
    name: "Photo Generator",
    icon: "image",
    credits: 10,
    description: "Generate stunning AI images from text prompts",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "pdf",
    name: "PDF Creator",
    icon: "document",
    credits: 5,
    description: "Create professional PDF documents",
    color: "from-red-500 to-orange-500",
  },
  {
    id: "book",
    name: "Book Writer",
    icon: "book",
    credits: 20,
    description: "Write and publish complete books with AI assistance",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "code",
    name: "Code Generator",
    icon: "code-slash",
    credits: 15,
    description: "Generate website and app code from descriptions",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "design",
    name: "Design Assistant",
    icon: "brush",
    credits: 12,
    description: "Create design mockups and UI suggestions",
    color: "from-yellow-500 to-orange-500",
  },
];

export default function CreateScreen() {
  const router = useRouter();
  const colors = useColors();
  const userCredits = 150;

  const handleSelectTool = (toolId: string) => {
    // Navigate to tool-specific screen
    // For now, we'll just show a placeholder
    router.push(`/(tabs)`);
  };

  const renderToolCard = ({ item }: { item: GeneratorTool }) => (
    <TouchableOpacity
      onPress={() => handleSelectTool(item.id)}
      className="bg-surface rounded-3xl p-6 mb-4 border border-border active:opacity-70"
      style={{ minHeight: 160 }}
    >
      <View className="flex-row items-start justify-between mb-4">
        <View className="w-14 h-14 bg-primary rounded-2xl items-center justify-center">
          <Ionicons name={item.icon as any} size={28} color="white" />
        </View>
        <View className="bg-primary/10 px-3 py-1 rounded-full flex-row items-center gap-1">
          <Ionicons name="flash" size={12} color={colors.primary} />
          <Text className="text-primary text-xs font-bold">{item.credits}</Text>
        </View>
      </View>

      <View className="gap-2 flex-1">
        <Text className="text-lg font-bold text-foreground">{item.name}</Text>
        <Text className="text-sm text-muted leading-relaxed">{item.description}</Text>
      </View>

      <View className="mt-4 pt-4 border-t border-border flex-row items-center justify-between">
        <Text className="text-xs text-muted font-medium">Tap to create</Text>
        <Ionicons name="arrow-forward" size={16} color={colors.primary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="bg-gradient-to-b from-primary to-primary/80 px-6 pt-6 pb-8">
          <Text className="text-white text-3xl font-bold mb-2">Create</Text>
          <Text className="text-white/70 text-sm">Choose a tool to get started</Text>
        </View>

        {/* Credits Info */}
        <View className="px-6 pt-6 pb-4">
          <View className="bg-credits/10 border border-credits/30 rounded-xl p-4 flex-row items-center gap-3">
            <Ionicons name="flash" size={20} color={colors.credits} />
            <View className="flex-1">
              <Text className="text-xs text-muted font-medium">Your Balance</Text>
              <Text className="text-lg font-bold text-foreground">{userCredits} credits</Text>
            </View>
            <TouchableOpacity className="bg-credits px-4 py-2 rounded-lg active:opacity-80">
              <Text className="text-white text-xs font-semibold">Buy More</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tools List */}
        <View className="px-6 py-4 gap-2">
          <FlatList
            data={GENERATORS}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={renderToolCard}
            contentContainerStyle={{ gap: 8 }}
          />
        </View>

        {/* Footer CTA */}
        <View className="px-6 py-6">
          <TouchableOpacity
            className="bg-gradient-to-r from-premium to-secondary rounded-2xl p-6 items-center active:opacity-80"
          >
            <Text className="text-white text-sm font-semibold mb-1">Want more credits?</Text>
            <Text className="text-white/80 text-xs">Upgrade to Pro for 500 credits/month</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
