import React, { createContext, useContext, useEffect, useState } from 'react';
import { database } from '../services/database';
import { seedDatabase } from '../services/seedData';

interface DatabaseContextType {
  isInitialized: boolean;
  isLoading: boolean;
  error: string | null;
  resetDatabase: () => Promise<void>;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export function useDatabaseContext(): DatabaseContextType {
  const context = useContext(DatabaseContext);
  if (context === undefined) {
    throw new Error('useDatabaseContext must be used within a DatabaseProvider');
  }
  return context;
}

interface DatabaseProviderProps {
  children: React.ReactNode;
}

export function DatabaseProvider({ children }: DatabaseProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeDatabase = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // Initialiser la base de données
        await database.init();
        
        // Ajouter les données d'exemple si nécessaire
        await seedDatabase();
        
        setIsInitialized(true);
      } catch (err) {
        console.error('Failed to initialize database:', err);
        setError(err instanceof Error ? err.message : 'Failed to initialize database');
      } finally {
        setIsLoading(false);
      }
    };

    initializeDatabase();
  }, []);

  const resetDatabase = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      await database.clearAll();
      await seedDatabase();
      
      // Forcer un rechargement de l'application
      window.location.reload();
    } catch (err) {
      console.error('Failed to reset database:', err);
      setError(err instanceof Error ? err.message : 'Failed to reset database');
    } finally {
      setIsLoading(false);
    }
  };

  const value: DatabaseContextType = {
    isInitialized,
    isLoading,
    error,
    resetDatabase
  };

  // Afficher un écran de chargement pendant l'initialisation
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <h2 className="text-lg text-foreground mb-2">Initialisation de l'application</h2>
          <p className="text-muted-foreground">Configuration de la base de données...</p>
        </div>
      </div>
    );
  }

  // Afficher l'erreur si l'initialisation a échoué
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center p-8 max-w-md">
          <div className="text-red-500 text-4xl mb-4">⚠️</div>
          <h2 className="text-lg text-foreground mb-2">Erreur d'initialisation</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:opacity-90"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <DatabaseContext.Provider value={value}>
      {children}
    </DatabaseContext.Provider>
  );
}