import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { seedTestUsers } from '../utils/seedAuth';

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Charger l'utilisateur depuis le localStorage au démarrage
  useEffect(() => {
    // Créer les utilisateurs de test au premier chargement
    seedTestUsers();
    
    const loadUser = () => {
      try {
        const storedUser = localStorage.getItem('canva_user');
        const storedSession = localStorage.getItem('canva_session');
        
        if (storedUser && storedSession) {
          const userData = JSON.parse(storedUser);
          const sessionData = JSON.parse(storedSession);
          
          // Vérifier si la session n'a pas expiré (7 jours)
          const now = new Date().getTime();
          const sessionExpiry = sessionData.expiresAt;
          
          if (now < sessionExpiry) {
            setUser({
              ...userData,
              createdAt: new Date(userData.createdAt)
            });
          } else {
            // Session expirée, nettoyer
            localStorage.removeItem('canva_user');
            localStorage.removeItem('canva_session');
          }
        }
      } catch (error) {
        console.error('Erreur lors du chargement de l\'utilisateur:', error);
        localStorage.removeItem('canva_user');
        localStorage.removeItem('canva_session');
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  const signIn = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Simulation d'une API - en réalité, vous auriez une vraie API
      const storedUsers = JSON.parse(localStorage.getItem('canva_users') || '[]');
      const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password);
      
      if (!foundUser) {
        return { success: false, error: 'Email ou mot de passe incorrect' };
      }

      const userData: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        avatar: foundUser.avatar,
        createdAt: new Date(foundUser.createdAt)
      };

      // Créer une session (expire dans 7 jours)
      const session = {
        userId: userData.id,
        createdAt: new Date().getTime(),
        expiresAt: new Date().getTime() + (7 * 24 * 60 * 60 * 1000)
      };

      localStorage.setItem('canva_user', JSON.stringify(userData));
      localStorage.setItem('canva_session', JSON.stringify(session));
      
      setUser(userData);
      return { success: true };
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return { success: false, error: 'Une erreur est survenue lors de la connexion' };
    }
  };

  const signUp = async (email: string, password: string, name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Vérifier si l'email existe déjà
      const storedUsers = JSON.parse(localStorage.getItem('canva_users') || '[]');
      const existingUser = storedUsers.find((u: any) => u.email === email);
      
      if (existingUser) {
        return { success: false, error: 'Un compte avec cet email existe déjà' };
      }

      // Créer un nouveau utilisateur
      const newUser = {
        id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
        email,
        password, // En réalité, le mot de passe serait hashé côté serveur
        name,
        createdAt: new Date().toISOString()
      };

      storedUsers.push(newUser);
      localStorage.setItem('canva_users', JSON.stringify(storedUsers));

      // Connecter automatiquement l'utilisateur
      const userData: User = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        createdAt: new Date(newUser.createdAt)
      };

      const session = {
        userId: userData.id,
        createdAt: new Date().getTime(),
        expiresAt: new Date().getTime() + (7 * 24 * 60 * 60 * 1000)
      };

      localStorage.setItem('canva_user', JSON.stringify(userData));
      localStorage.setItem('canva_session', JSON.stringify(session));
      
      setUser(userData);
      return { success: true };
    } catch (error) {
      console.error('Erreur d\'inscription:', error);
      return { success: false, error: 'Une erreur est survenue lors de l\'inscription' };
    }
  };

  const signOut = () => {
    localStorage.removeItem('canva_user');
    localStorage.removeItem('canva_session');
    setUser(null);
  };

  const updateProfile = async (data: Partial<User>): Promise<void> => {
    if (!user) return;

    try {
      const updatedUser = { ...user, ...data };
      
      // Mettre à jour dans le localStorage
      localStorage.setItem('canva_user', JSON.stringify(updatedUser));
      
      // Mettre à jour dans la liste des utilisateurs
      const storedUsers = JSON.parse(localStorage.getItem('canva_users') || '[]');
      const userIndex = storedUsers.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        storedUsers[userIndex] = { ...storedUsers[userIndex], ...data };
        localStorage.setItem('canva_users', JSON.stringify(storedUsers));
      }
      
      setUser(updatedUser);
    } catch (error) {
      console.error('Erreur de mise à jour du profil:', error);
      throw error;
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    signIn,
    signUp,
    signOut,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};