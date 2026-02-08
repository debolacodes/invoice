import { Slot, useRouter, useSegments, useRootNavigationState } from 'expo-router';
import { useEffect } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const MainLayout = () => {
    const { user, loading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    const rootNavigationState = useRootNavigationState();

    useEffect(() => {
        if (!rootNavigationState?.key || loading) return;

        const inAuthGroup = segments[0] === '(tabs)';
        const publicRoutes = ['login', 'signup', 'reset'];
        const currentRoute = segments[segments.length - 1]; // e.g. 'login'



        if (
            // If the user is not signed in and the initial segment is not anything in the auth group.
            !user &&
            inAuthGroup
        ) {
            // Redirect to the sign-in page.
            console.log("Redirecting to /login");
            router.replace('/login');
        } else if (user && (publicRoutes.includes(currentRoute) || segments.length === 0)) {
            // Redirect away from the sign-in page.
            console.log("Redirecting to /(tabs)/dashboard");
            router.replace('/(tabs)/dashboard');
        }
    }, [user, loading, segments, rootNavigationState?.key]);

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
