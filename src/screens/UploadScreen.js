import {
    ActivityIndicator,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { useFileViewModel } from "../viewmodels/useFileViewModel";

export default function UploadScreen() {
    const {
        selectedFile,
        isImagePreview,
        uploadResponse,
        filename,
        setFilename,
        deleteMessage,
        uploadLoading,
        deleteLoading,
        uploadProgress,
        uploadError,
        deleteError,
        pickFile,
        upload,
        remove,
    } = useFileViewModel();

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Subir archivo</Text>

            <Pressable style={styles.button} onPress={pickFile}>
                <Text style={styles.buttonText}>Seleccionar archivo</Text>
            </Pressable>

            {selectedFile ? (
                <>
                    <Text style={styles.info}>
                        Seleccionado: {selectedFile.name}
                    </Text>

                    {isImagePreview ? (
                        <Image
                            source={{ uri: selectedFile.uri }}
                            style={styles.preview}
                            resizeMode="contain"
                        />
                    ) : null}
                </>
            ) : null}

            {uploadLoading ? (
                <View style={styles.progressContainer}>
                    <View style={styles.progressBar}>
                        <View
                            style={[
                                styles.progressFill,
                                { width: `${uploadProgress}%` },
                            ]}
                        />
                    </View>
                    <Text style={styles.progressText}>
                        Subiendo... {uploadProgress}%
                    </Text>
                </View>
            ) : null}

            <Pressable
                style={[styles.button, uploadLoading && styles.buttonDisabled]}
                onPress={upload}
                disabled={uploadLoading}
            >
                {uploadLoading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Subir</Text>
                )}
            </Pressable>

            {uploadError ? <Text style={styles.error}>{uploadError}</Text> : null}

            {uploadResponse ? (
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Respuesta del servidor</Text>
                    <Text style={styles.item}>{uploadResponse.mensaje}</Text>
                    {uploadResponse.archivo ? (
                        <>
                            <Text style={styles.item}>
                                Nombre: {uploadResponse.archivo.nombre}
                            </Text>
                            <Text style={styles.item}>
                                Original: {uploadResponse.archivo.original}
                            </Text>
                            <Text style={styles.item}>
                                URL: {uploadResponse.archivo.url}
                            </Text>
                        </>
                    ) : null}
                </View>
            ) : null}

            <View style={styles.divider} />

            <Text style={styles.title}>Eliminar archivo</Text>

            <TextInput
                style={styles.input}
                placeholder="Nombre del archivo (ej: 1717430000-foto.jpg)"
                value={filename}
                onChangeText={setFilename}
                autoCapitalize="none"
            />

            <Pressable
                style={[styles.buttonDanger, deleteLoading && styles.buttonDisabled]}
                onPress={remove}
                disabled={deleteLoading}
            >
                {deleteLoading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Eliminar</Text>
                )}
            </Pressable>

            {deleteError ? <Text style={styles.error}>{deleteError}</Text> : null}
            {deleteMessage ? (
                <Text style={styles.success}>{deleteMessage}</Text>
            ) : null}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 24,
        backgroundColor: "#fff",
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
    },
    button: {
        backgroundColor: "#007AFF",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 12,
    },
    buttonDanger: {
        backgroundColor: "#FF3B30",
        padding: 14,
        borderRadius: 8,
        alignItems: "center",
        marginBottom: 12,
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },
    info: {
        fontSize: 14,
        marginBottom: 12,
        color: "#333",
    },
    preview: {
        width: "100%",
        height: 200,
        borderRadius: 8,
        backgroundColor: "#f0f0f0",
        marginBottom: 12,
    },
    progressContainer: {
        marginBottom: 12,
    },
    progressBar: {
        height: 8,
        backgroundColor: "#e0e0e0",
        borderRadius: 4,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#007AFF",
    },
    progressText: {
        marginTop: 6,
        fontSize: 14,
        color: "#555",
        textAlign: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
    },
    card: {
        backgroundColor: "#f5f5f5",
        borderRadius: 8,
        padding: 16,
        marginTop: 8,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 8,
    },
    item: {
        fontSize: 14,
        marginBottom: 4,
        color: "#333",
    },
    divider: {
        height: 1,
        backgroundColor: "#ddd",
        marginVertical: 24,
    },
    error: {
        color: "red",
        marginBottom: 12,
        textAlign: "center",
    },
    success: {
        color: "green",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },
});
