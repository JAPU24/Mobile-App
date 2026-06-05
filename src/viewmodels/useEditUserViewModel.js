import { useEffect, useState } from "react";
import { getUserById, updateUser } from "../services/userService";

export function useEditUserViewModel(userId) {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [loadingUser, setLoadingUser] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadUser = async () => {
            setLoadingUser(true);
            setError("");

            try {
                const user = await getUserById(userId);
                setNombre(user.nombre);
                setEmail(user.email);
            } catch (err) {
                setError(err.message || "Error al cargar usuario");
            } finally {
                setLoadingUser(false);
            }
        };

        loadUser();
    }, [userId]);

    const submit = async () => {
        setError("");

        if (!nombre.trim() || !email.trim() || !password.trim()) {
            setError("Todos los campos son obligatorios");
            return false;
        }

        setLoading(true);

        try {
            await updateUser(userId, {
                nombre: nombre.trim(),
                email: email.trim(),
                password,
            });
            return true;
        } catch (err) {
            setError(err.message || "Error al actualizar usuario");
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        nombre,
        setNombre,
        email,
        setEmail,
        password,
        setPassword,
        loading,
        loadingUser,
        error,
        submit,
    };
}
