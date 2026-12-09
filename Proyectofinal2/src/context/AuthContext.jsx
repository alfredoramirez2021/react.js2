import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase/config";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoadingAuth(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  const login = (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      return Promise.reject(
        new Error("Configurá las credenciales de Firebase en .env para iniciar sesión.")
      );
    }
    return signInWithEmailAndPassword(auth, email, password);
  };

  const register = (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      return Promise.reject(
        new Error("Configurá las credenciales de Firebase en .env para registrarte.")
      );
    }
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const logout = () => {
    if (!isFirebaseConfigured || !auth) {
      return Promise.resolve();
    }
    return signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loadingAuth,
        isFirebaseConfigured,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}