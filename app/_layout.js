import { Slot, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const MainLayout = () => {
    const { user, loading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (loading) return;

        const inAuthGroup = segments[0] === '(auth)';

        if (!user && !inAuthGroup) {
            router.replace('/login');
        } else if (user && inAuthGroup) {
            router.replace('/(tabs)/dashboard');
        }
    }, [user, loading, segments]);

    return <Slot />;
};

export default function RootLayout() {
    return (
        <SafeAreaProvider>
            <AuthProvider>
                <PaperProvider>
                    <MainLayout />
                </PaperProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
