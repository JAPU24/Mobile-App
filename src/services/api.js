import { Platform } from "react-native";

// Web: http://localhost:3000
// Android emulador: http://10.0.2.2:3000
// iOS simulator / dispositivo: ajustar según entorno
export const API_BASE_URL =
    Platform.OS === "web"
        ? "http://localhost:3000"
        : Platform.OS === "android"
          ? "http://10.0.2.2:3000"
          : "http://localhost:3000";

export async function apiFetch(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
        ...options,
    });

    return response;
}
