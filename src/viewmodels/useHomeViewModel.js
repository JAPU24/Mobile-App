import { useEffect, useState } from "react";
import { getAppInfo } from "../services/exampleService";
import { User } from "../models/User";

export function useHomeViewModel() {
    const [appInfo, setAppInfo] = useState(null);
    const [sampleUser, setSampleUser] = useState(null);

    useEffect(() => {
        const info = getAppInfo();
        setAppInfo(info);

        setSampleUser(
            User.fromJson({
                id: 1,
                nombre: "Usuario de ejemplo",
                email: "ejemplo@demo.com",
            })
        );
    }, []);

    return {
        appInfo,
        sampleUser,
    };
}
