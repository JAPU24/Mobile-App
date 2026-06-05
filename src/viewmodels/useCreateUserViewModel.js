import { useCallback, useEffect, useState } from "react";
import { createUser } from "../services/userService";

export function useCreateUserViewModel() {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const submit = async () => {
        setError("");

        if (!nombre.trim() || !email.trim() || !password.trim()) {
            setError("Todos los campos son obligatorios");
            return false;
        }

        setLoading(true);

        try {
            await createUser({
                nombre: nombre.trim(),
                email: email.trim(),
                password,
            });
            return true;
        } catch (err) {
            setError(err.message || "Error al crear usuario");
            return false;
        } finally {
            setLoading(false);
        }
    };

    const reset = useCallback(() => {
        setNombre("");
        setEmail("");
        setPassword("");
        setError("");
    }, []);

    useEffect(() => {
        return () => reset();
    }, [reset]);

    return {
        nombre,
        setNombre,
        email,
        setEmail,
        password,
        setPassword,
        loading,
        error,
        submit,
    };
}
