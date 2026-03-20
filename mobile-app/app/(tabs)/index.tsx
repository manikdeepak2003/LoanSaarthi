import { View, Text, ScrollView, TextInput } from "react-native";
import Card from "../../src/components/Card";
import Btn from "../../src/components/Btn";
import { colors } from "../../src/constants/colors";

export default function Home() {
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16 }}
    >
      {/* Header */}
      <View style={{ marginBottom: 16 }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>
          Hello, Deepak 👋
        </Text>
      </View>

      {/* Profile Completion */}
      <Card>
        <Text style={{ fontSize: 14 }}>
          Profile <Text style={{ fontWeight: "600" }}>80%</Text> Complete
        </Text>

        <View
          style={{
            height: 6,
            backgroundColor: "#E5E7EB",
            borderRadius: 10,
            marginVertical: 10,
          }}
        >
          <View
            style={{
              width: "80%",
              height: 6,
              backgroundColor: colors.primary,
              borderRadius: 10,
            }}
          />
        </View>

        <Text style={{ color: colors.primary }}>Finish Setup →</Text>
      </Card>

      {/* Eligibility */}
      <Card>
        <Text style={{ fontWeight: "600", marginBottom: 6 }}>
          Your Loan Eligibility
        </Text>

        <Text style={{ fontSize: 20, fontWeight: "700" }}>
          ₹25,00,000
        </Text>

        <Text style={{ color: colors.subText, marginVertical: 4 }}>
          Interest from 8.5%
        </Text>

        <Btn title="View Details" onPress={() => { }} />
      </Card>

      {/* Compare Loans */}
      <Btn title="Compare Loans" onPress={() => { }} />

      {/* Recommended */}
      <Text style={{ fontWeight: "600", marginTop: 16 }}>
        Recommended for You
      </Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {["SBI", "HDFC", "ICICI"].map((bank, i) => (
          <Card key={i} style={{ width: 200, marginRight: 10 }}>
            <Text style={{ fontWeight: "600" }}>{bank} Loan</Text>
            <Text style={{ fontSize: 18, fontWeight: "700" }}>
              {8 + i}.5% Interest
            </Text>

            <Btn title="Apply Now" onPress={() => { }} />
          </Card>
        ))}
      </ScrollView>

      {/* Applications */}
      <Text style={{ fontWeight: "600", marginTop: 16 }}>
        Your Applications
      </Text>

      <Card>
        <Text>Loan #12345 - Under Review</Text>
      </Card>

      <Card>
        <Text>Loan #56789 - Approved ✅</Text>
      </Card>

      {/* EMI Calculator */}
      <Text style={{ fontWeight: "600", marginTop: 16 }}>
        EMI Calculator
      </Text>

      <Card>
        <TextInput
          placeholder="Loan Amount"
          style={{
            backgroundColor: "#F3F4F6",
            padding: 10,
            borderRadius: 8,
            marginBottom: 10,
          }}
        />

        <TextInput
          placeholder="Duration (Years)"
          style={{
            backgroundColor: "#F3F4F6",
            padding: 10,
            borderRadius: 8,
            marginBottom: 10,
          }}
        />

        <Btn title="Calculate EMI" onPress={() => { }} />
      </Card>

      {/* Help + Notifications */}
      <View style={{ flexDirection: "row", gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Card>
            <Text style={{ fontWeight: "600" }}>Need Help?</Text>
            <Text>Chat with advisor</Text>
          </Card>
        </View>

        <View style={{ flex: 1 }}>
          <Card>
            <Text style={{ fontWeight: "600" }}>Notifications</Text>
            <Text>Document verified ✅</Text>
          </Card>
        </View>
      </View>
    </ScrollView>
  );
}