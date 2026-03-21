import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../../src/constants/colors";

export default function Profile() {
  const [data, setData] = useState({
    name: "Manik Mittal",
    dob: "**/**/2003",
    phone: "******63240",
    email: "man********@gmail.com",
    address: "Delhi, India",
    course: "B.Tech",
    college: "ABC University",
    year: "2nd Year",
    marks: "85%",
    loanAmount: "₹10,00,000",
    duration: "5 Years",
    bank: "SBI",
    pan: "*****443J",
    gender: "Male",
    marital: "Single",
  });

  const Row = ({ label, value, editable, field }: any) => (
    <View style={{ paddingVertical: 14 }}>
      <Text style={{ color: "#6B7280", fontSize: 13 }}>{label}</Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: 4,
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "500" }}>{value}</Text>

        {editable && (
          <TouchableOpacity
            onPress={() => {
              // later we will open input modal
              alert(`Edit ${field}`);
            }}
          >
            <Ionicons name="pencil" size={18} color="#6B7280" />
          </TouchableOpacity>
        )}
      </View>

      <View
        style={{
          height: 1,
          backgroundColor: "#E5E7EB",
          marginTop: 10,
        }}
      />
    </View>
  );

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff", padding: 16 }}>
      {/* HEADER */}
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: "600" }}>
          Personal details
        </Text>
      </View>

      {/* PROFILE AVATAR */}
      <View style={{ alignItems: "center", marginBottom: 20 }}>
        <View
          style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: "#EC4899",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 40, color: "#fff" }}>M</Text>
        </View>

        <TouchableOpacity
          style={{
            marginTop: 10,
            paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#E5E7EB",
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons name="camera" size={16} />
          <Text style={{ marginLeft: 6 }}>Edit</Text>
        </TouchableOpacity>
      </View>

      {/* PERSONAL DETAILS */}
      <Row label="Full name (as on PAN card)" value={data.name} />
      <Row label="Date of Birth" value={data.dob} />
      <Row label="Mobile Number" value={data.phone} editable field="phone" />
      <Row label="Email" value={data.email} editable field="email" />
      <Row label="Address" value={data.address} editable field="address" />

      {/* EDUCATION */}
      <Text style={sectionTitle}>Education Details</Text>
      <Row label="Course" value={data.course} editable field="course" />
      <Row label="College Name" value={data.college} editable field="college" />
      <Row label="Current Year" value={data.year} editable field="year" />
      <Row label="Marks (%)" value={data.marks} editable field="marks" />

      {/* LOAN */}
      <Text style={sectionTitle}>Loan Details</Text>
      <Row label="Loan Amount" value={data.loanAmount} editable field="loan" />
      <Row label="Duration" value={data.duration} editable field="duration" />
      <Row label="Preferred Bank" value={data.bank} editable field="bank" />

      {/* KYC */}
      <Text style={sectionTitle}>KYC Details</Text>
      <Row label="PAN Number" value={data.pan} />
      <Row label="Gender" value={data.gender} />
      <Row
        label="Marital Status"
        value={data.marital}
        editable
        field="marital"
      />
    </ScrollView>
  );
}

const sectionTitle = {
  fontSize: 16,
  fontWeight: "600",
  marginTop: 20,
  marginBottom: 10,
};