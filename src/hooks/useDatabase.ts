import { useState, useEffect, useCallback } from 'react';
import { database } from '../services/database';
import { 
  Project, 
  Folder, 
  Template, 
  BrandAsset, 
  AppIntegration, 
  RecentActivity, 
  UserPreferences,
  DatabaseTables,
  TableName
} from '../types/database';
import { generateProjectId, generateFolderId, generateAssetId, generateActivityId } from '../utils/generateId';

// Hook générique pour les opérations CRUD
export function useDatabase() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initDB = async () => {
      try {
        setIsLoading(true);
        await database.init();
        setIsInitialized(true);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to initialize database');
      } finally {
        setIsLoading(false);
      }
    };

    initDB();
  }, []);

  const create = useCallback(async <T extends TableName>(
    table: T, 
    data: DatabaseTables[T]
  ): Promise<DatabaseTables[T] | null> => {
    try {
      setError(null);
      return await database.create(table, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create item');
      return null;
    }
  }, []);

  const read = useCallback(async <T extends TableName>(
    table: T, 
    id: string
  ): Promise<DatabaseTables[T] | null> => {
    try {
      setError(null);
      return await database.read(table, id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to read item');
      return null;
    }
  }, []);

  const update = useCallback(async <T extends TableName>(
    table: T, 
    data: DatabaseTables[T]
  ): Promise<DatabaseTables[T] | null> => {
    try {
      setError(null);
      return await database.update(table, data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update item');
      return null;
    }
  }, []);

  const remove = useCallback(async <T extends TableName>(
    table: T, 
    id: string
  ): Promise<boolean> => {
    try {
      setError(null);
      await database.delete(table, id);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete item');
      return false;
    }
  }, []);

  const getAll = useCallback(async <T extends TableName>(
    table: T
  ): Promise<DatabaseTables[T][]> => {
    try {
      setError(null);
      return await database.getAll(table);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get items');
      return [];
    }
  }, []);

  return {
    isInitialized,
    isLoading,
    error,
    create,
    read,
    update,
    remove,
    getAll
  };
}

// Hook spécialisé pour les projets
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const [projectsData, foldersData] = await Promise.all([
        database.getAll('projects'),
        database.getAll('folders')
      ]);
      setProjects(projectsData);
      setFolders(foldersData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const createProject = useCallback(async (projectData: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project | null> => {
    try {
      const now = new Date();
      const project: Project = {
        ...projectData,
        id: generateProjectId(),
        createdAt: now,
        updatedAt: now
      };
      
      const created = await database.create('projects', project);
      if (created) {
        setProjects(prev => [created, ...prev]);
        
        // Ajouter une activité
        await database.addActivity({
          type: 'project_created',
          projectId: created.id,
          message: `Nouveau projet "${created.name}" créé`,
          timestamp: now
        });
      }
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
      return null;
    }
  }, []);

  const updateProject = useCallback(async (project: Project): Promise<Project | null> => {
    try {
      const updated = await database.update('projects', {
        ...project,
        updatedAt: new Date()
      });
      if (updated) {
        setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
        
        // Ajouter une activité
        await database.addActivity({
          type: 'project_edited',
          projectId: updated.id,
          message: `Projet "${updated.name}" modifié`,
          timestamp: new Date()
        });
      }
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update project');
      return null;
    }
  }, []);

  const deleteProject = useCallback(async (id: string): Promise<boolean> => {
    try {
      await database.delete('projects', id);
      setProjects(prev => prev.filter(p => p.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete project');
      return false;
    }
  }, []);

  const createFolder = useCallback(async (folderData: Omit<Folder, 'id' | 'createdAt' | 'updatedAt'>): Promise<Folder | null> => {
    try {
      const now = new Date();
      const folder: Folder = {
        ...folderData,
        id: generateFolderId(),
        createdAt: now,
        updatedAt: now
      };
      
      const created = await database.create('folders', folder);
      if (created) {
        setFolders(prev => [created, ...prev]);
      }
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create folder');
      return null;
    }
  }, []);

  const getProjectsByFolder = useCallback(async (folderId?: string): Promise<Project[]> => {
    try {
      return await database.getProjectsByFolder(folderId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get projects by folder');
      return [];
    }
  }, []);

  const getStarredProjects = useCallback(async (): Promise<Project[]> => {
    try {
      return await database.getStarredProjects();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get starred projects');
      return [];
    }
  }, []);

  const getRecentProjects = useCallback(async (limit?: number): Promise<Project[]> => {
    try {
      return await database.getRecentProjects(limit);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get recent projects');
      return [];
    }
  }, []);

  return {
    projects,
    folders,
    isLoading,
    error,
    loadData,
    createProject,
    updateProject,
    deleteProject,
    createFolder,
    getProjectsByFolder,
    getStarredProjects,
    getRecentProjects
  };
}

// Hook spécialisé pour les modèles
export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTemplates = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const templatesData = await database.getAll('templates');
      setTemplates(templatesData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load templates');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTemplates();
  }, [loadTemplates]);

  const getTemplatesByCategory = useCallback(async (category: string): Promise<Template[]> => {
    try {
      return await database.getTemplatesByCategory(category);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get templates by category');
      return [];
    }
  }, []);

  const useTemplate = useCallback(async (template: Template): Promise<void> => {
    try {
      await database.addActivity({
        type: 'template_used',
        templateId: template.id,
        message: `Modèle "${template.name}" utilisé`,
        timestamp: new Date()
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to track template usage');
    }
  }, []);

  return {
    templates,
    isLoading,
    error,
    loadTemplates,
    getTemplatesByCategory,
    useTemplate
  };
}

// Hook spécialisé pour les assets de marque
export function useBrandAssets() {
  const [assets, setAssets] = useState<BrandAsset[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAssets = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const assetsData = await database.getAll('brandAssets');
      setAssets(assetsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load brand assets');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const createAsset = useCallback(async (assetData: Omit<BrandAsset, 'id' | 'createdAt' | 'updatedAt'>): Promise<BrandAsset | null> => {
    try {
      const now = new Date();
      const asset: BrandAsset = {
        ...assetData,
        id: generateAssetId(),
        createdAt: now,
        updatedAt: now
      };
      
      const created = await database.create('brandAssets', asset);
      if (created) {
        setAssets(prev => [created, ...prev]);
        
        // Ajouter une activité
        await database.addActivity({
          type: 'brand_updated',
          message: `Nouvel asset "${created.name}" ajouté à la marque`,
          timestamp: now
        });
      }
      return created;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create brand asset');
      return null;
    }
  }, []);

  const updateAsset = useCallback(async (asset: BrandAsset): Promise<BrandAsset | null> => {
    try {
      const updated = await database.update('brandAssets', {
        ...asset,
        updatedAt: new Date()
      });
      if (updated) {
        setAssets(prev => prev.map(a => a.id === updated.id ? updated : a));
      }
      return updated;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update brand asset');
      return null;
    }
  }, []);

  const deleteAsset = useCallback(async (id: string): Promise<boolean> => {
    try {
      await database.delete('brandAssets', id);
      setAssets(prev => prev.filter(a => a.id !== id));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete brand asset');
      return false;
    }
  }, []);

  const getAssetsByType = useCallback((type: BrandAsset['type']): BrandAsset[] => {
    return assets.filter(asset => asset.type === type);
  }, [assets]);

  return {
    assets,
    isLoading,
    error,
    loadAssets,
    createAsset,
    updateAsset,
    deleteAsset,
    getAssetsByType
  };
}

// Hook pour les préférences utilisateur
export function useUserPreferences() {
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPreferences = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const prefs = await database.getUserPreferences();
      setPreferences(prefs);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load preferences');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPreferences();
  }, [loadPreferences]);

  const updatePreferences = useCallback(async (updates: Partial<UserPreferences>): Promise<void> => {
    try {
      setError(null);
      const updated = await database.updateUserPreferences(updates);
      setPreferences(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update preferences');
    }
  }, []);

  return {
    preferences,
    isLoading,
    error,
    loadPreferences,
    updatePreferences
  };
}

// Hook pour l'activité récente
export function useRecentActivity() {
  const [activities, setActivities] = useState<RecentActivity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadActivity = useCallback(async (limit?: number) => {
    try {
      setIsLoading(true);
      setError(null);
      const activityData = await database.getRecentActivity(limit);
      setActivities(activityData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load activity');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadActivity();
  }, [loadActivity]);

  return {
    activities,
    isLoading,
    error,
    loadActivity
  };
}