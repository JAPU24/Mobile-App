import { StyleSheet, Text, View } from "react-native";

export default function HelloCard({ title, subtitle, items = [] }) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
            {items.map((item) => (
                <Text key={item.label} style={styles.item}>
                    {item.label}: {item.value}
                </Text>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: "#f5f5f5",
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
        width: "100%",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: "#555",
        marginBottom: 12,
    },
    item: {
        fontSize: 14,
        marginBottom: 4,
    },
});
