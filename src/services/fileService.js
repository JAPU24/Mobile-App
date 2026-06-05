import { Platform } from "react-native";
import { API_BASE_URL } from "./api";
import { getToken } from "./authService";

function buildFormData(asset) {
    const formData = new FormData();

    if (Platform.OS === "web") {
        return fetch(asset.uri)
            .then((response) => response.blob())
            .then((blob) => {
                formData.append("file", blob, asset.name);
                return formData;
            });
    }

    formData.append("file", {
        uri: asset.uri,
        name: asset.name,
        type: asset.mimeType || "application/octet-stream",
    });

    return Promise.resolve(formData);
}

export function uploadFile(asset, onProgress) {
    return new Promise(async (resolve, reject) => {
        try {
            const token = await getToken();

            if (!token) {
                throw new Error("No hay sesión activa");
            }

            const formData = await buildFormData(asset);
            const xhr = new XMLHttpRequest();

            xhr.open("POST", `${API_BASE_URL}/api/files/upload`);
            xhr.setRequestHeader("Authorization", `Bearer ${token}`);

            xhr.upload.onprogress = (event) => {
                if (event.lengthComputable && onProgress) {
                    onProgress(Math.round((event.loaded / event.total) * 100));
                }
            };

            xhr.onload = () => {
                try {
                    const data = JSON.parse(xhr.responseText);

                    if (xhr.status >= 200 && xhr.status < 300) {
                        resolve(data);
                    } else {
                        reject(new Error(data.mensaje || "Error al subir archivo"));
                    }
                } catch (err) {
                    reject(new Error("Error al procesar respuesta del servidor"));
                }
            };

            xhr.onerror = () => {
                reject(new Error("Error de red al subir archivo"));
            };

            xhr.send(formData);
        } catch (err) {
            reject(err);
        }
    });
}

export async function deleteFile(filename) {
    const token = await getToken();

    if (!token) {
        throw new Error("No hay sesión activa");
    }

    const response = await fetch(
        `${API_BASE_URL}/api/files/${encodeURIComponent(filename)}`,
        {
            method: "DELETE",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "Error al eliminar archivo");
    }

    return data;
}

export function isImageFile(asset) {
    return asset?.mimeType?.startsWith("image/") ?? false;
}
