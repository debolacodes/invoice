import React, { createContext, useState, useEffect, useContext } from 'react';
import { Platform } from 'react-native';
import { auth } from '../firebaseConfig';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    GoogleAuthProvider,
    signInWithCredential
} from 'firebase/auth';
import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri, ResponseType } from 'expo-auth-session';

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [request, response, promptAsync] = Google.useAuthRequest({
        iosClientId: '282851016114-1arkp9cd25si679h49f783ouae3l1co9.apps.googleusercontent.com',
        androidClientId: '282851016114-i7ln13talrgj01j01ob53oigvs864pnb.apps.googleusercontent.com',
        webClientId: '282851016114-a291p9fa6hb35u301bgiutd8s8gn0q51.apps.googleusercontent.com',


        redirectUri: Platform.select({
            ios: makeRedirectUri({
                scheme: 'com.googleusercontent.apps.282851016114-1arkp9cd25si679h49f783ouae3l1co9'
            }),
            android: makeRedirectUri({
                native: 'com.jaji.pos:/oauth2redirect/google',
                scheme: 'com.jaji.pos'
            }),
            web: undefined, // Let Expo handle web redirect
        }),
    });

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            console.log("Auth State Changed:", user ? "User is logged in" : "User is logged out");
            setUser(user);
            setLoading(false);
        });
        return unsubscribe;
    }, []);



    const signIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const signUp = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const logout = () => {
        return signOut(auth);
    };

    const signInWithGoogle = async () => {
        try {
            const result = await promptAsync();
            console.log("Google Sign In Result:", JSON.stringify(result));

            if (result?.type === 'success') {
                // Try to find id_token (implicit flow)
                let { id_token } = result.params;

                // If no id_token, check for authorization code (PKCE flow)
                if (!id_token && result.params.code) {
                    const { code } = result.params;

                    // For PKCE, we need the extra params from the request to exchange code
                    // ensure request is loaded
                    if (request && request.codeVerifier) {
                        try {
                            const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/x-www-form-urlencoded",
                                },
                                body: new URLSearchParams({
                                    client_id: request.clientId,
                                    code: code,
                                    grant_type: "authorization_code",
                                    redirect_uri: request.redirectUri,
                                    code_verifier: request.codeVerifier,
                                }).toString(),
                            });

                            const tokenData = await tokenResponse.json();

                            if (tokenData.id_token) {
                                id_token = tokenData.id_token;
                            }
                        } catch (exchangeError) {
                            console.error("Manual Token Exchange Failed:", exchangeError);
                        }
                    }
                }

                if (!id_token && result.authentication?.idToken) {
                    id_token = result.authentication.idToken;
                }

                if (!id_token) {
                    throw new Error("No ID Token found in Google Sign In result. Ensure ResponseType is correct or Code Exchange is handled.");
                }

                const credential = GoogleAuthProvider.credential(id_token);
                await signInWithCredential(auth, credential);
                console.log("Firebase Sign In Successful");

                // Manually update user state to avoid race condition with onAuthStateChanged
                if (auth.currentUser) {
                    setUser(auth.currentUser);
                }
            }
        } catch (e) {
            console.error("Google Sign In Error", e);
            throw e;
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            loading,
            signIn,
            signUp,
            logout,
            signInWithGoogle,
            googleRequest: request
        }}>
            {children}
        </AuthContext.Provider>
    );
};
