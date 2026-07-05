import { ScrollView, Text, View, TouchableOpacity, TextInput, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { trpc } from "@/lib/trpc";

const TEMPLATES = [
  { id: "resume", name: "Resume", icon: "document" },
  { id: "report", name: "Report", icon: "document-text" },
  { id: "invoice", name: "Invoice", icon: "receipt" },
  { id: "letter", name: "Letter", icon: "mail" },
  { id: "proposal", name: "Proposal", icon: "briefcase" },
  { id: "blank", name: "Blank", icon: "document" },
];

export default function PDFCreatorScreen() {
  const router = useRouter();
  const colors = useColors();
  const [selectedTemplate, setSelectedTemplate] = useState("resume");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const creditsQuery = trpc.credits.getBalance.useQuery();
  const deductCreditsMutation = trpc.credits.deduct.useMutation();
  const createProjectMutation = trpc.projects.create.useMutation();

  const creditCost = 5;
  const canGenerate = (creditsQuery.data?.balance || 0) >= creditCost && title.trim().length > 0;

  const handleGenerate = async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    try {
      // Deduct credits
      await deductCreditsMutation.mutateAsync({
        amount: creditCost,
        reason: "PDF generation",
      });

      // Save project
      await createProjectMutation.mutateAsync({
        type: "pdf",
        title,
        description: `Template: ${selectedTemplate}`,
        content: JSON.stringify({
          template: selectedTemplate,
          content,
        }),
      });

      // Refetch credits
      creditsQuery.refetch();

      // Show success and navigate back
      router.back();
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const renderTemplateCard = ({ item }: { item: (typeof TEMPLATES)[0] }) => (
    <TouchableOpacity
      onPress={() => setSelectedTemplate(item.id)}
      className={`flex-1 p-4 rounded-xl border m-2 items-center ${
        selectedTemplate === item.id
          ? "bg-primary border-primary"
          : "bg-surface border-border"
      }`}
    >
      <Ionicons
        name={item.icon as any}
        size={24}
        color={selectedTemplate === item.id ? "white" : colors.primary}
      />
      <Text
        className={`text-xs font-semibold mt-2 ${
          selectedTemplate === item.id ? "text-white" : "text-foreground"
        }`}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="bg-gradient-to-b from-primary to-primary/80 px-6 pt-6 pb-8 flex-row items-center justify-between">
          <View>
            <Text className="text-white text-3xl font-bold mb-2">PDF Creator</Text>
            <Text className="text-white/70 text-sm">Create professional documents</Text>
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View className="px-6 py-6 gap-6">
          {/* Credits Info */}
          <View className="bg-credits/10 border border-credits/30 rounded-xl p-4 flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <Ionicons name="flash" size={20} color={colors.credits} />
              <View>
                <Text className="text-xs text-muted font-medium">Your Balance</Text>
                <Text className="text-lg font-bold text-foreground">{creditsQuery.data?.balance || 0} credits</Text>
              </View>
            </View>
            <View className="bg-credits/20 px-3 py-1 rounded-full">
              <Text className="text-credits text-xs font-semibold">{creditCost} needed</Text>
            </View>
          </View>

          {/* Template Selector */}
          <View className="gap-2">
            <Text className="text-foreground font-semibold">Choose Template</Text>
            <FlatList
              data={TEMPLATES}
              keyExtractor={(item) => item.id}
              numColumns={3}
              scrollEnabled={false}
              renderItem={renderTemplateCard}
              columnWrapperStyle={{ justifyContent: "space-between" }}
            />
          </View>

          {/* Title Input */}
          <View className="gap-2">
            <Text className="text-foreground font-semibold">Document Title</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl p-4 text-foreground"
              placeholder="e.g., My Professional Resume"
              placeholderTextColor={colors.muted}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          {/* Content Input */}
          <View className="gap-2">
            <Text className="text-foreground font-semibold">Content</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl p-4 text-foreground"
              placeholder="Enter your content here..."
              placeholderTextColor={colors.muted}
              value={content}
              onChangeText={setContent}
              multiline
              numberOfLines={6}
            />
          </View>

          {/* Generate Button */}
          <TouchableOpacity
            onPress={handleGenerate}
            disabled={!canGenerate || isGenerating}
            className={`py-4 rounded-xl items-center ${
              canGenerate ? "bg-primary" : "bg-muted/30"
            }`}
          >
            <Ionicons name="document-text" size={20} color="white" />
            <Text className="text-white font-semibold mt-2">
              Create PDF ({creditCost} credits)
            </Text>
          </TouchableOpacity>

          {/* Insufficient Credits Message */}
          {!canGenerate && (creditsQuery.data?.balance || 0) < creditCost && (
            <View className="bg-warning/10 border border-warning rounded-xl p-4">
              <View className="flex-row items-center gap-2 mb-2">
                <Ionicons name="alert-circle" size={20} color={colors.warning} />
                <Text className="text-warning font-semibold">Insufficient Credits</Text>
              </View>
              <Text className="text-warning text-sm mb-3">
                You need {creditCost - (creditsQuery.data?.balance || 0)} more credits.
              </Text>
              <TouchableOpacity className="bg-warning px-4 py-2 rounded-lg">
                <Text className="text-white font-semibold text-sm">Buy Credits</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
