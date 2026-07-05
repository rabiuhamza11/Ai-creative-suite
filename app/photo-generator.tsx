import { ScrollView, Text, View, TouchableOpacity, TextInput, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { trpc } from "@/lib/trpc";

const STYLES = ["Realistic", "Cartoon", "Abstract", "Oil Painting", "Digital Art", "Watercolor"];
const RESOLUTIONS = [
  { label: "512x512", value: "512" },
  { label: "768x768", value: "768" },
  { label: "1024x1024", value: "1024" },
];

export default function PhotoGeneratorScreen() {
  const router = useRouter();
  const colors = useColors();
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("Realistic");
  const [selectedResolution, setSelectedResolution] = useState("512");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const creditsQuery = trpc.credits.getBalance.useQuery();
  const deductCreditsMutation = trpc.credits.deduct.useMutation();
  const createProjectMutation = trpc.projects.create.useMutation();

  const creditCost = 10;
  const canGenerate = (creditsQuery.data?.balance || 0) >= creditCost && prompt.trim().length > 0;

  const handleGenerate = async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    try {
      // Deduct credits
      await deductCreditsMutation.mutateAsync({
        amount: creditCost,
        reason: "Photo generation",
      });

      // Simulate image generation (in real app, call LLM API)
      // For now, we'll use a placeholder
      const mockImageUrl = `https://via.placeholder.com/${selectedResolution}?text=Generated+Image`;
      setGeneratedImage(mockImageUrl);

      // Save project
      await createProjectMutation.mutateAsync({
        type: "photo",
        title: prompt.substring(0, 50),
        description: `Style: ${selectedStyle}, Resolution: ${selectedResolution}`,
        content: JSON.stringify({
          prompt,
          style: selectedStyle,
          resolution: selectedResolution,
          imageUrl: mockImageUrl,
        }),
      });

      // Refetch credits
      creditsQuery.refetch();
    } catch (error) {
      console.error("Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generatedImage) return;
    // Save to device or cloud
    router.back();
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="bg-gradient-to-b from-primary to-primary/80 px-6 pt-6 pb-8 flex-row items-center justify-between">
          <View>
            <Text className="text-white text-3xl font-bold mb-2">Photo Generator</Text>
            <Text className="text-white/70 text-sm">Create stunning AI images</Text>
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

          {/* Prompt Input */}
          <View className="gap-2">
            <Text className="text-foreground font-semibold">Describe your image</Text>
            <TextInput
              className="bg-surface border border-border rounded-xl p-4 text-foreground"
              placeholder="e.g., A sunset beach with palm trees and golden light"
              placeholderTextColor={colors.muted}
              value={prompt}
              onChangeText={setPrompt}
              multiline
              numberOfLines={4}
            />
            <Text className="text-muted text-xs">{prompt.length}/500 characters</Text>
          </View>

          {/* Style Selector */}
          <View className="gap-2">
            <Text className="text-foreground font-semibold">Style</Text>
            <View className="flex-row flex-wrap gap-2">
              {STYLES.map((style) => (
                <TouchableOpacity
                  key={style}
                  onPress={() => setSelectedStyle(style)}
                  className={`px-4 py-2 rounded-full border ${
                    selectedStyle === style
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      selectedStyle === style ? "text-white" : "text-foreground"
                    }`}
                  >
                    {style}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Resolution Selector */}
          <View className="gap-2">
            <Text className="text-foreground font-semibold">Resolution</Text>
            <View className="flex-row gap-2">
              {RESOLUTIONS.map((res) => (
                <TouchableOpacity
                  key={res.value}
                  onPress={() => setSelectedResolution(res.value)}
                  className={`flex-1 py-3 rounded-lg border ${
                    selectedResolution === res.value
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`text-sm font-semibold text-center ${
                      selectedResolution === res.value ? "text-white" : "text-foreground"
                    }`}
                  >
                    {res.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Generated Image Preview */}
          {generatedImage && (
            <View className="gap-2">
              <Text className="text-foreground font-semibold">Generated Image</Text>
              <View className="bg-surface rounded-xl border border-border overflow-hidden">
                <View className="w-full aspect-square bg-muted/10 items-center justify-center">
                  <Ionicons name="image" size={48} color={colors.muted} />
                  <Text className="text-muted text-sm mt-2">Image Preview</Text>
                </View>
              </View>
            </View>
          )}

          {/* Generate Button */}
          <TouchableOpacity
            onPress={handleGenerate}
            disabled={!canGenerate || isGenerating}
            className={`py-4 rounded-xl items-center ${
              canGenerate ? "bg-primary" : "bg-muted/30"
            }`}
          >
            {isGenerating ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Ionicons name="sparkles" size={20} color="white" />
                <Text className="text-white font-semibold mt-2">
                  Generate Image ({creditCost} credits)
                </Text>
              </>
            )}
          </TouchableOpacity>

          {/* Save Button */}
          {generatedImage && (
            <TouchableOpacity
              onPress={handleSave}
              className="py-3 rounded-xl items-center border border-primary"
            >
              <Text className="text-primary font-semibold">Save to Projects</Text>
            </TouchableOpacity>
          )}

          {/* Insufficient Credits Message */}
          {!canGenerate && (creditsQuery.data?.balance || 0) < creditCost && (
            <View className="bg-warning/10 border border-warning rounded-xl p-4">
              <View className="flex-row items-center gap-2 mb-2">
                <Ionicons name="alert-circle" size={20} color={colors.warning} />
                <Text className="text-warning font-semibold">Insufficient Credits</Text>
              </View>
              <Text className="text-warning text-sm mb-3">
                You need {creditCost - (creditsQuery.data?.balance || 0)} more credits to generate an image.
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
