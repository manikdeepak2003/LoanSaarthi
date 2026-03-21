import { View, Text } from "react-native";
import { useRouter } from "expo-router";
import Btn from "@/src/components/Btn";

export default function ApplyTab() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "700" }}>
        Apply for Loan
      </Text>

      <Btn
        title="Start Application"
        onPress={() => router.push("/apply/step1")}
      />
    </View>
  );
}