import { View, Text, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Card from "../../src/components/Card";
import Btn from "../../src/components/Btn";
import { colors } from "../../src/constants/colors";

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView
      style={{ backgroundColor: colors.background, padding: 16 }}
    >
      <Text style={{ fontSize: 22, fontWeight: "700", marginBottom: 10 }}>
        Hi Manik 👋
      </Text>

      {/* Main Card */}
      <Card>
        <Text style={{ fontSize: 18, fontWeight: "600" }}>
          Get Education Loan
        </Text>
        <Text style={{ color: colors.subText, marginVertical: 6 }}>
          Apply easily with lowest interest rates
        </Text>

        <Btn title="Apply Now" onPress={() => router.push("/apply")} />
      </Card>

      {/* Features */}
      <Card>
        <Text style={{ fontWeight: "600" }}>Compare Loans</Text>
        <Btn
          title="View Options"
          onPress={() => router.push("/loan-options")}
        />
      </Card>

      <Card>
        <Text style={{ fontWeight: "600" }}>Track Application</Text>
        <Btn
          title="Check Status"
          onPress={() => router.push("/status")}
        />
      </Card>

      <Card>
        <Text style={{ fontWeight: "600" }}>Upload Documents</Text>
        <Btn
          title="Upload Now"
          onPress={() => router.push("/documents")}
        />
      </Card>
    </ScrollView>
  );
}