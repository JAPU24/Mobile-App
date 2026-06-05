import { User } from "../models/User";
import { apiFetch } from "./api";
import { getToken } from "./authService";

async function fetchWithAuth(endpoint) {
    const token = await getToken();

    if (!token) {
        throw new Error("No hay sesión activa");
    }

    const response = await apiFetch(endpoint, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || `Error en ${endpoint}`);
    }

    return data;
}

export async function fetchConcurrentUsers() {
    const start = Date.now();

    const [allUsersData, userOneData] = await Promise.all([
        fetchWithAuth("/api/users"),
        fetchWithAuth("/api/users/1"),
    ]);

    const elapsedMs = Date.now() - start;

    const userOneRecord = Array.isArray(userOneData) ? userOneData[0] : userOneData;

    return {
        elapsedMs,
        allUsers: allUsersData.map(User.fromJson),
        userOne: userOneRecord ? User.fromJson(userOneRecord) : null,
    };
}
