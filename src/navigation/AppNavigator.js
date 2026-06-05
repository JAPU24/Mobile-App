import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import LoginScreen from "../screens/LoginScreen";
import UsersScreen from "../screens/UsersScreen";
import ConcurrentScreen from "../screens/ConcurrentScreen";
import UploadScreen from "../screens/UploadScreen";
import CreateUserScreen from "../screens/CreateUserScreen";
import EditUserScreen from "../screens/EditUserScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Login">
                <Stack.Screen
                    name="Login"
                    component={LoginScreen}
                    options={{ title: "Login" }}
                />
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{ title: "Inicio" }}
                />
                <Stack.Screen
                    name="Users"
                    component={UsersScreen}
                    options={{ title: "Usuarios" }}
                />
                <Stack.Screen
                    name="CreateUser"
                    component={CreateUserScreen}
                    options={{ title: "Crear usuario" }}
                />
                <Stack.Screen
                    name="EditUser"
                    component={EditUserScreen}
                    options={{ title: "Editar usuario" }}
                />
                <Stack.Screen
                    name="Concurrent"
                    component={ConcurrentScreen}
                    options={{ title: "Concurrente" }}
                />
                <Stack.Screen
                    name="Upload"
                    component={UploadScreen}
                    options={{ title: "Archivos" }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
