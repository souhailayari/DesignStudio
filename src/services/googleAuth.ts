// Service d'authentification Google avec simulation Firebase
// En production, vous utiliseriez Firebase SDK avec les vraies clés API

export interface GoogleUser {
  id: string;
  email: string;
  name: string;
  avatar: string;
  givenName: string;
  familyName: string;
}

// Mock Google Auth pour la démo
class MockGoogleAuth {
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;
    
    // Simulation de l'initialisation de Google Auth
    await new Promise(resolve => setTimeout(resolve, 500));
    this.isInitialized = true;
    console.log('Google Auth initialisé (mode démo)');
  }

  async signInWithPopup(): Promise<{ user: GoogleUser } | null> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // Simulation d'une popup Google
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simuler un utilisateur Google de test
        const mockUser: GoogleUser = {
          id: 'google_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
          email: 'utilisateur.demo@gmail.com',
          name: 'Utilisateur Démo',
          avatar: 'https://lh3.googleusercontent.com/a/default-user=s96-c',
          givenName: 'Utilisateur',
          familyName: 'Démo'
        };

        resolve({ user: mockUser });
      }, 1000);
    });
  }

  async signOut(): Promise<void> {
    // Simulation de la déconnexion
    await new Promise(resolve => setTimeout(resolve, 300));
  }
}

export const googleAuth = new MockGoogleAuth();

// Interface pour Firebase Auth (en production)
/*
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut as firebaseSignOut } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);
export const signOut = () => firebaseSignOut(auth);
*/