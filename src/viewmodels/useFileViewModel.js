import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";
import { deleteFile, isImageFile, uploadFile } from "../services/fileService";

export function useFileViewModel() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadResponse, setUploadResponse] = useState(null);
    const [filename, setFilename] = useState("");
    const [deleteMessage, setDeleteMessage] = useState("");
    const [uploadLoading, setUploadLoading] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [uploadError, setUploadError] = useState("");
    const [deleteError, setDeleteError] = useState("");

    const pickFile = async () => {
        setUploadError("");
        setUploadResponse(null);
        setUploadProgress(0);

        const result = await DocumentPicker.getDocumentAsync({
            copyToCacheDirectory: true,
        });

        if (result.canceled) {
            return;
        }

        const asset = result.assets[0];
        setSelectedFile(asset);
    };

    const upload = async () => {
        if (!selectedFile) {
            setUploadError("Selecciona un archivo primero");
            return;
        }

        setUploadLoading(true);
        setUploadError("");
        setUploadResponse(null);
        setUploadProgress(0);

        try {
            const data = await uploadFile(selectedFile, (progress) => {
                setUploadProgress(progress);
            });
            setUploadResponse(data);
            setUploadProgress(100);

            if (data.archivo?.nombre) {
                setFilename(data.archivo.nombre);
            }
        } catch (err) {
            setUploadError(err.message || "Error al subir archivo");
            setUploadProgress(0);
        } finally {
            setUploadLoading(false);
        }
    };

    const remove = async () => {
        if (!filename.trim()) {
            setDeleteError("Ingresa el nombre del archivo");
            return;
        }

        setDeleteLoading(true);
        setDeleteError("");
        setDeleteMessage("");

        try {
            const data = await deleteFile(filename.trim());
            setDeleteMessage(data.mensaje || "Archivo eliminado");
        } catch (err) {
            setDeleteError(err.message || "Error al eliminar archivo");
        } finally {
            setDeleteLoading(false);
        }
    };

    return {
        selectedFile,
        isImagePreview: isImageFile(selectedFile),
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
    };
}
