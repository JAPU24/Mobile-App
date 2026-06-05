import { useCallback, useState } from "react";
import { deleteUser as deleteUserService, getUsers } from "../services/userService";

export function useUsersViewModel() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const loadUsers = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const data = await getUsers();
            setUsers(data);
        } catch (err) {
            setError(err.message || "Error al cargar usuarios");
            setUsers([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const removeUser = async (id) => {
        setDeletingId(id);
        setError("");

        try {
            await deleteUserService(id);
            await loadUsers();
            return true;
        } catch (err) {
            setError(err.message || "Error al eliminar usuario");
            return false;
        } finally {
            setDeletingId(null);
        }
    };

    return {
        users,
        loading,
        error,
        deletingId,
        loadUsers,
        removeUser,
    };
}
