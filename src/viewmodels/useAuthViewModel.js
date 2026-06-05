import { useState } from "react";
import { login as loginService } from "../services/authService";

export function useAuthViewModel() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const login = async () => {
        setError("");

        if (!email.trim() || !password.trim()) {
            setError("Email y contraseña son obligatorios");
            return false;
        }

        setLoading(true);

        try {
            await loginService(email.trim(), password);
            return true;
        } catch (err) {
            setError(err.message || "Error al iniciar sesión");
            return false;
        } finally {
            setLoading(false);
        }
    };

    return {
        email,
        setEmail,
        password,
        setPassword,
        error,
        loading,
        login,
    };
}
