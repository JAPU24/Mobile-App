import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { useUsersViewModel } from "../viewmodels/useUsersViewModel";

export default function UsersScreen({ navigation }) {
    const { users, loading, error, deletingId, loadUsers, removeUser } =
        useUsersViewModel();

    useFocusEffect(
        useCallback(() => {
            loadUsers();
        }, [loadUsers])
    );

    const handleDelete = (user) => {
        Alert.alert(
            "Eliminar usuario",
            `¿Eliminar a ${user.nombre}?`,
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: () => removeUser(user.id),
                },
            ]
        );
    };

    if (loading && users.length === 0) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" />
                <Text style={styles.loadingText}>Cargando usuarios...</Text>
            </View>
        );
    }

    if (error && users.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error}</Text>
                <Pressable style={styles.button} onPress={loadUsers}>
                    <Text style={styles.buttonText}>Reintentar</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <FlatList
            data={users}
            keyExtractor={(item) => String(item.id)}
            contentContainerStyle={styles.list}
            refreshing={loading}
            onRefresh={loadUsers}
            ListHeaderComponent={
                <View style={styles.header}>
                    <Pressable
                        style={styles.button}
                        onPress={() => navigation.navigate("CreateUser")}
                    >
                        <Text style={styles.buttonText}>+ Crear usuario</Text>
                    </Pressable>
                    {error ? <Text style={styles.errorInline}>{error}</Text> : null}
                </View>
            }
            ListEmptyComponent={
                <Text style={styles.empty}>No hay usuarios registrados</Text>
            }
            renderItem={({ item }) => (
                <View style={styles.card}>
                    <Text style={styles.name}>{item.nombre}</Text>
                    <Text style={styles.email}>{item.email}</Text>
                    <Text style={styles.id}>ID: {item.id}</Text>

                    <View style={styles.actions}>
                        <Pressable
                            style={styles.buttonSmall}
                            onPress={() =>
                                navigation.navigate("EditUser", { userId: item.id })
                            }
                        >
                            <Text style={styles.buttonText}>Editar</Text>
                        </Pressable>

                        <Pressable
                            style={[styles.buttonDanger, deletingId === item.id && styles.buttonDisabled]}
                            onPress={() => handleDelete(item)}
                            disabled={deletingId === item.id}
                        >
                            {deletingId === item.id ? (
                                <ActivityIndicator color="#fff" size="small" />
                            ) : (
                                <Text style={styles.buttonText}>Eliminar</Text>
                            )}
                        </Pressable>
                    </View>
                </View>
            )}
        />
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
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: "#555",
    },
    list: {
        padding: 16,
        backgroundColor: "#fff",
    },
    header: {
        marginBottom: 16,
    },
    card: {
        backgroundColor: "#f5f5f5",
        borderRadius: 8,
        padding: 16,
        marginBottom: 12,
    },
    name: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 4,
    },
    email: {
        fontSize: 14,
        color: "#333",
        marginBottom: 4,
    },
    id: {
        fontSize: 12,
        color: "#666",
        marginBottom: 12,
    },
    actions: {
        flexDirection: "row",
        gap: 8,
    },
    empty: {
        textAlign: "center",
        fontSize: 16,
        color: "#555",
        marginTop: 24,
    },
    error: {
        color: "red",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 16,
    },
    errorInline: {
        color: "red",
        marginTop: 8,
        textAlign: "center",
    },
    button: {
        backgroundColor: "#007AFF",
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonSmall: {
        flex: 1,
        backgroundColor: "#007AFF",
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonDanger: {
        flex: 1,
        backgroundColor: "#FF3B30",
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: "center",
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },
});
