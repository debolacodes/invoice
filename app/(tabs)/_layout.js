import { Tabs } from 'expo-router';
import { IconButton } from 'react-native-paper';
import { useAuth } from '../../context/AuthContext';

export default function TabLayout() {
    const { logout } = useAuth();

    return (
        <Tabs screenOptions={{
            headerRight: () => (
                <IconButton icon="logout" onPress={logout} />
            ),
        }}>
            <Tabs.Screen
                name="dashboard"
                options={{
                    title: "Dashboard",
                    tabBarIcon: ({ color, size }) => <IconButton icon="view-dashboard" iconColor={color} size={size} />
                }}
            />
            <Tabs.Screen
                name="invoices"
                options={{
                    title: "Invoices",
                    headerShown: false,
                    tabBarIcon: ({ color, size }) => <IconButton icon="file-document" iconColor={color} size={size} />
                }}
            />
        </Tabs>
    );
}
