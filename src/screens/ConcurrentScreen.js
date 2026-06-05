import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useConcurrentViewModel } from "../viewmodels/useConcurrentViewModel";

export default function ConcurrentScreen() {
    const {
        allUsers,
        userOne,
        elapsedMs,
        loading,
        error,
        runConcurrent,
    } = useConcurrentViewModel();

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>
                    Ejecutando peticiones en paralelo...
                </Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error}</Text>
                <Pressable style={styles.button} onPress={runConcurrent}>
                    <Text style={styles.buttonText}>Reintentar</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Consumo concurrente</Text>
            <Text style={styles.subtitle}>
                Promise.all → GET /api/users + GET /api/users/1
            </Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Tiempo de ejecución</Text>
                <Text style={styles.highlight}>{elapsedMs} ms</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>GET /api/users</Text>
                <Text style={styles.result}>
                    Total usuarios: {allUsers.length}
                </Text>
                {allUsers.map((user) => (
                    <Text key={user.id} style={styles.item}>
                        • {user.nombre} ({user.email})
                    </Text>
                ))}
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>GET /api/users/1</Text>
                {userOne ? (
                    <>
                        <Text style={styles.item}>ID: {userOne.id}</Text>
                        <Text style={styles.item}>Nombre: {userOne.nombre}</Text>
                        <Text style={styles.item}>Email: {userOne.email}</Text>
                    </>
                ) : (
                    <Text style={styles.item}>Usuario con ID 1 no encontrado</Text>
                )}
            </View>

            <Pressable style={styles.button} onPress={runConcurrent}>
                <Text style={styles.buttonText}>Ejecutar de nuevo</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#fff",
    },
    container: {
        padding: 16,
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 14,
        color: "#555",
        marginBottom: 16,
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: "#555",
    },
    card: {
        backgroundColor: "#f5f5f5",
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8,
    },
    highlight: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#007AFF",
    },
    result: {
        fontSize: 14,
        marginBottom: 8,
    },
    item: {
        fontSize: 14,
        marginBottom: 4,
        color: "#333",
    },
    error: {
        color: "red",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 16,
    },
    button: {
        backgroundColor: "#007AFF",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 8,
        marginBottom: 24,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },
});
