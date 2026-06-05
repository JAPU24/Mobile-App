import { useCallback, useEffect, useState } from "react";
import { fetchConcurrentUsers } from "../services/concurrentService";

export function useConcurrentViewModel() {
    const [allUsers, setAllUsers] = useState([]);
    const [userOne, setUserOne] = useState(null);
    const [elapsedMs, setElapsedMs] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const runConcurrent = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const result = await fetchConcurrentUsers();
            setAllUsers(result.allUsers);
            setUserOne(result.userOne);
            setElapsedMs(result.elapsedMs);
        } catch (err) {
            setError(err.message || "Error en peticiones concurrentes");
            setAllUsers([]);
            setUserOne(null);
            setElapsedMs(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        runConcurrent();
    }, [runConcurrent]);

    return {
        allUsers,
        userOne,
        elapsedMs,
        loading,
        error,
        runConcurrent,
    };
}
