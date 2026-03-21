import { View, Text } from "react-native";
import ProgressBar from "../../src/components/ProgressBar";
import Btn from "../../src/components/Btn";

export default function Step4() {
    return (
        <View style={{ flex: 1, padding: 16 }}>
            <ProgressBar progress={100} />

            <Text style={{ fontSize: 20, fontWeight: "700" }}>
                Upload Documents
            </Text>

            <Text>Aadhaar Upload</Text>
            <Btn title="Upload Aadhaar" onPress={() => { }} />

            <Text>PAN Upload</Text>
            <Btn title="Upload PAN" onPress={() => { }} />

            <Text>Marksheet Upload</Text>
            <Btn title="Upload Marksheet" onPress={() => { }} />

            <Btn title="Submit Application" onPress={() => alert("Done ✅")} />
        </View>
    );
}