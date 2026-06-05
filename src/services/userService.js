import { User } from "../models/User";
import { apiFetch } from "./api";
import { getToken } from "./authService";

async function getAuthHeaders() {
    const token = await getToken();

    if (!token) {
        throw new Error("No hay sesión activa");
    }

    return {
        Authorization: `Bearer ${token}`,
    };
}

export async function getUsers() {
    const response = await apiFetch("/api/users", {
        headers: await getAuthHeaders(),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "Error al cargar usuarios");
    }

    return data.map(User.fromJson);
}

export async function getUserById(id) {
    const response = await apiFetch(`/api/users/${id}`, {
        headers: await getAuthHeaders(),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "Error al cargar usuario");
    }

    const record = Array.isArray(data) ? data[0] : data;

    if (!record) {
        throw new Error("Usuario no encontrado");
    }

    return User.fromJson(record);
}

export async function createUser({ nombre, email, password }) {
    const response = await apiFetch("/api/users/register", {
        method: "POST",
        body: JSON.stringify({ nombre, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || data.sqlMessage || "Error al crear usuario");
    }

    return data;
}

export async function updateUser(id, { nombre, email, password }) {
    const response = await apiFetch(`/api/users/${id}`, {
        method: "PUT",
        headers: await getAuthHeaders(),
        body: JSON.stringify({ nombre, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "Error al actualizar usuario");
    }

    return data;
}

export async function deleteUser(id) {
    const response = await apiFetch(`/api/users/${id}`, {
        method: "DELETE",
        headers: await getAuthHeaders(),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "Error al eliminar usuario");
    }

    return data;
}
