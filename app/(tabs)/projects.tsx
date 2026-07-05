import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";

interface Project {
  id: string;
  title: string;
  type: "photo" | "pdf" | "book" | "code" | "design";
  date: string;
  creditsUsed: number;
  thumbnail?: string;
}

const MOCK_PROJECTS: Project[] = [
  {
    id: "1",
    title: "Sunset Beach Paradise",
    type: "photo",
    date: "Today at 2:30 PM",
    creditsUsed: 10,
  },
  {
    id: "2",
    title: "Professional Resume 2024",
    type: "pdf",
    date: "Yesterday",
    creditsUsed: 5,
  },
  {
    id: "3",
    title: "The AI Revolution",
    type: "book",
    date: "3 days ago",
    creditsUsed: 20,
  },
  {
    id: "4",
    title: "E-commerce Website",
    type: "code",
    date: "1 week ago",
    creditsUsed: 15,
  },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case "photo":
      return "image";
    case "pdf":
      return "document";
    case "book":
      return "book";
    case "code":
      return "code-slash";
    case "design":
      return "brush";
    default:
      return "document";
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case "photo":
      return "#3B82F6";
    case "pdf":
      return "#EF4444";
    case "book":
      return "#D946EF";
    case "code":
      return "#10B981";
    case "design":
      return "#F59E0B";
    default:
      return "#6366F1";
  }
};

export default function ProjectsScreen() {
  const colors = useColors();

  const renderProjectCard = ({ item }: { item: Project }) => (
    <TouchableOpacity
      className="bg-surface rounded-2xl p-4 mb-3 border border-border flex-row items-center gap-4 active:opacity-70"
    >
      <View
        className="w-12 h-12 rounded-xl items-center justify-center"
        style={{ backgroundColor: `${getTypeColor(item.type)}20` }}
      >
        <Ionicons name={getTypeIcon(item.type) as any} size={20} color={getTypeColor(item.type)} />
      </View>

      <View className="flex-1">
        <Text className="text-foreground font-semibold mb-1">{item.title}</Text>
        <View className="flex-row items-center gap-3">
          <Text className="text-muted text-xs">{item.date}</Text>
          <View className="flex-row items-center gap-1">
            <Ionicons name="flash" size={12} color={colors.credits} />
            <Text className="text-credits text-xs font-medium">{item.creditsUsed}</Text>
          </View>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={20} color={colors.muted} />
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="bg-gradient-to-b from-primary to-primary/80 px-6 pt-6 pb-8">
          <Text className="text-white text-3xl font-bold mb-2">Projects</Text>
          <Text className="text-white/70 text-sm">Your creative works</Text>
        </View>

        {/* Projects List */}
        <View className="px-6 py-6">
          {MOCK_PROJECTS.length > 0 ? (
            <FlatList
              data={MOCK_PROJECTS}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={renderProjectCard}
              contentContainerStyle={{ gap: 4 }}
            />
          ) : (
            <View className="items-center justify-center py-12">
              <Ionicons name="document-outline" size={48} color={colors.muted} />
              <Text className="text-muted text-center mt-4 font-medium">No projects yet</Text>
              <Text className="text-muted text-center text-sm mt-2">
                Create your first project to get started
              </Text>
            </View>
          )}
        </View>

        {/* Stats Section */}
        {MOCK_PROJECTS.length > 0 && (
          <View className="px-6 py-6 gap-4">
            <View className="bg-surface rounded-2xl p-4 border border-border">
              <Text className="text-muted text-xs font-medium mb-2">Total Credits Used</Text>
              <View className="flex-row items-baseline gap-2">
                <Text className="text-2xl font-bold text-foreground">
                  {MOCK_PROJECTS.reduce((sum, p) => sum + p.creditsUsed, 0)}
                </Text>
                <Text className="text-muted text-sm">credits</Text>
              </View>
            </View>

            <View className="bg-surface rounded-2xl p-4 border border-border">
              <Text className="text-muted text-xs font-medium mb-3">By Type</Text>
              <View className="gap-2">
                {["photo", "pdf", "book", "code", "design"].map((type) => {
                  const count = MOCK_PROJECTS.filter((p) => p.type === type).length;
                  return count > 0 ? (
                    <View key={type} className="flex-row items-center justify-between">
                      <View className="flex-row items-center gap-2">
                        <Ionicons
                          name={getTypeIcon(type) as any}
                          size={16}
                          color={getTypeColor(type)}
                        />
                        <Text className="text-foreground text-sm capitalize">{type}</Text>
                      </View>
                      <Text className="text-muted text-sm font-medium">{count}</Text>
                    </View>
                  ) : null;
                })}
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
