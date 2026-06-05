import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiFetch } from "./api";

const TOKEN_KEY = "jwt_token";

export async function login(email, password) {
    const response = await apiFetch("/api/users/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "Error al iniciar sesión");
    }

    await saveToken(data.token);

    return data;
}

export async function saveToken(token) {
    await AsyncStorage.setItem(TOKEN_KEY, token);
}

export async function getToken() {
    return AsyncStorage.getItem(TOKEN_KEY);
}

export async function removeToken() {
    await AsyncStorage.removeItem(TOKEN_KEY);
}
