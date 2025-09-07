import { Database, RefreshCw, Download, Upload, Info } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { useDatabaseContext } from '../contexts/DatabaseContext';
import { useProjects, useTemplates, useBrandAssets } from '../hooks/useDatabase';
import { database } from '../services/database';
import { resetDatabase } from '../services/seedData';
import { toast } from 'sonner@2.0.3';

export function DatabaseInfo() {
  const [isResetting, setIsResetting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  const { isInitialized, isLoading, error } = useDatabaseContext();
  const { projects } = useProjects();
  const { templates } = useTemplates();
  const { assets } = useBrandAssets();

  const handleReset = async () => {
    if (!confirm('Êtes-vous sûr de vouloir réinitialiser la base de données ? Toutes vos données seront perdues.')) {
      return;
    }

    try {
      setIsResetting(true);
      await resetDatabase();
      toast.success('Base de données réinitialisée avec succès');
      // Rechargement de la page pour refleter les changements
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      toast.error('Erreur lors de la réinitialisation');
    } finally {
      setIsResetting(false);
    }
  };

  const handleExport = async () => {
    try {
      setIsExporting(true);
      const data = await database.exportData();
      
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json'
      });
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `canva-clone-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast.success('Données exportées avec succès');
    } catch (error) {
      toast.error('Erreur lors de l\'export des données');
    } finally {
      setIsExporting(false);
    }
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      try {
        const text = await file.text();
        const data = JSON.parse(text);
        
        if (!confirm('Êtes-vous sûr de vouloir importer ces données ? Cela remplacera les données actuelles.')) {
          return;
        }

        await database.clearAll();
        await database.importData(data);
        
        toast.success('Données importées avec succès');
        setTimeout(() => window.location.reload(), 1000);
      } catch (error) {
        toast.error('Erreur lors de l\'import des données');
      }
    };
    input.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Database className="h-6 w-6" />
        <h2>Base de données locale</h2>
      </div>

      {error && (
        <Alert variant="destructive">
          <Info className="h-4 w-4" />
          <AlertDescription>
            Erreur de base de données: {error}
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Projets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">projets créés</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Modèles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{templates.length}</div>
            <p className="text-xs text-muted-foreground">modèles disponibles</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Assets de marque</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assets.length}</div>
            <p className="text-xs text-muted-foreground">éléments de marque</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>État de la base de données</CardTitle>
          <CardDescription>
            Informations sur l'état actuel de la base de données locale
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <span>État:</span>
            <Badge variant={isInitialized ? "default" : isLoading ? "secondary" : "destructive"}>
              {isInitialized ? "Initialisée" : isLoading ? "Chargement..." : "Erreur"}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <span>Stockage:</span>
            <Badge variant="outline">IndexedDB (Local)</Badge>
          </div>

          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">
              La base de données locale utilise IndexedDB pour stocker vos projets, modèles et paramètres directement dans votre navigateur.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Actions de gestion</CardTitle>
          <CardDescription>
            Gérez votre base de données locale
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={handleExport}
              disabled={isExporting || !isInitialized}
            >
              <Download className="h-4 w-4" />
              {isExporting ? 'Export...' : 'Exporter'}
            </Button>

            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={handleImport}
              disabled={!isInitialized}
            >
              <Upload className="h-4 w-4" />
              Importer
            </Button>

            <Button 
              variant="destructive" 
              className="flex items-center gap-2"
              onClick={handleReset}
              disabled={isResetting || !isInitialized}
            >
              <RefreshCw className={`h-4 w-4 ${isResetting ? 'animate-spin' : ''}`} />
              {isResetting ? 'Réinitialisation...' : 'Réinitialiser'}
            </Button>
          </div>

          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              <strong>Attention:</strong> La réinitialisation supprimera toutes vos données et les remplacera par les données d'exemple.
              Pensez à exporter vos données importantes avant de réinitialiser.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    </div>
  );
}