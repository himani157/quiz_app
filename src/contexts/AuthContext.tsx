import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { storage } from '../utils/storage';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initializeAuth = async () => {
            // Initialize storage
            await storage.create();

            // Check if user data exists in storage
            const storedUser = await storage.get('user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }

            // Set up auth state listener
            const unsubscribe = onAuthStateChanged(auth, async (user) => {
                setUser(user);
                setLoading(false);

                // Store user data in storage for persistence
                if (user) {
                    await storage.set('user', JSON.stringify({
                        uid: user.uid,
                        phoneNumber: user.phoneNumber,
                        refreshToken: user.refreshToken
                    }));
                } else {
                    await storage.remove('user');
                }
            });

            return unsubscribe;
        };

        initializeAuth().then(unsubscribe => {
            return unsubscribe;
        });
    }, []);

    const logout = async () => {
        try {
            await signOut(auth);
            await storage.remove('user');
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const value = {
        user,
        loading,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};