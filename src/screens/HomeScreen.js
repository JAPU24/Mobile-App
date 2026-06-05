import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import HelloCard from "../components/HelloCard";
import { useHomeViewModel } from "../viewmodels/useHomeViewModel";

export default function HomeScreen({ navigation }) {
    const { appInfo, sampleUser } = useHomeViewModel();

    if (!appInfo || !sampleUser) {
        return (
            <View style={styles.container}>
                <Text>Cargando...</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>Proyecto React Native + MVVM</Text>

            <HelloCard
                title="Estructura lista"
                subtitle={appInfo.phase}
                items={[
                    { label: "App", value: appInfo.appName },
                    { label: "Arquitectura", value: appInfo.architecture },
                    { label: "Backend", value: appInfo.backendUrl },
                ]}
            />

            <HelloCard
                title="Modelo de ejemplo"
                subtitle="src/models/User.js"
                items={[
                    { label: "ID", value: String(sampleUser.id) },
                    { label: "Nombre", value: sampleUser.nombre },
                    { label: "Email", value: sampleUser.email },
                ]}
            />

            <Pressable
                style={styles.button}
                onPress={() => navigation.navigate("Users")}
            >
                <Text style={styles.buttonText}>Ver usuarios</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={() => navigation.navigate("Concurrent")}
            >
                <Text style={styles.buttonText}>Consumo concurrente</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={() => navigation.navigate("Upload")}
            >
                <Text style={styles.buttonText}>Subir / eliminar archivos</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
    },
    header: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 24,
        textAlign: "center",
    },
    button: {
        backgroundColor: "#007AFF",
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 8,
        marginTop: 8,
        width: "100%",
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
    },
});
