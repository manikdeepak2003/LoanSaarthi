import { View, StyleSheet } from "react-native";
import { colors } from "../constants/colors";

export default function Card({ children }: any) {
    return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.card,
        padding: 16,
        borderRadius: 14,
        marginVertical: 8,

        // iOS shadow
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 4 },

        // Android shadow
        elevation: 4
    }
});