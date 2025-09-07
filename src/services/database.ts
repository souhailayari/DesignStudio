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
import { generateActivityId } from '../utils/generateId';

class LocalDatabase {
  private dbName = 'CanvaCloneDB';
  private version = 1;
  private db: IDBDatabase | null = null;

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;

        // Store pour les projets
        if (!db.objectStoreNames.contains('projects')) {
          const projectStore = db.createObjectStore('projects', { keyPath: 'id' });
          projectStore.createIndex('folderId', 'folderId', { unique: false });
          projectStore.createIndex('type', 'type', { unique: false });
          projectStore.createIndex('createdAt', 'createdAt', { unique: false });
          projectStore.createIndex('isStarred', 'isStarred', { unique: false });
        }

        // Store pour les dossiers
        if (!db.objectStoreNames.contains('folders')) {
          const folderStore = db.createObjectStore('folders', { keyPath: 'id' });
          folderStore.createIndex('parentId', 'parentId', { unique: false });
        }

        // Store pour les modèles
        if (!db.objectStoreNames.contains('templates')) {
          const templateStore = db.createObjectStore('templates', { keyPath: 'id' });
          templateStore.createIndex('category', 'category', { unique: false });
          templateStore.createIndex('isPremium', 'isPremium', { unique: false });
        }

        // Store pour les assets de marque
        if (!db.objectStoreNames.contains('brandAssets')) {
          const brandStore = db.createObjectStore('brandAssets', { keyPath: 'id' });
          brandStore.createIndex('type', 'type', { unique: false });
        }

        // Store pour les intégrations d'apps
        if (!db.objectStoreNames.contains('appIntegrations')) {
          const appStore = db.createObjectStore('appIntegrations', { keyPath: 'id' });
          appStore.createIndex('category', 'category', { unique: false });
          appStore.createIndex('isInstalled', 'isInstalled', { unique: false });
        }

        // Store pour l'activité récente
        if (!db.objectStoreNames.contains('recentActivity')) {
          const activityStore = db.createObjectStore('recentActivity', { keyPath: 'id' });
          activityStore.createIndex('timestamp', 'timestamp', { unique: false });
          activityStore.createIndex('type', 'type', { unique: false });
        }

        // Store pour les préférences utilisateur
        if (!db.objectStoreNames.contains('userPreferences')) {
          db.createObjectStore('userPreferences', { keyPath: 'id' });
        }
      };
    });
  }

  // Méthodes génériques CRUD
  async create<T extends TableName>(table: T, data: DatabaseTables[T]): Promise<DatabaseTables[T]> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([table], 'readwrite');
      const store = transaction.objectStore(table);
      const request = store.add(data);

      request.onsuccess = () => resolve(data);
      request.onerror = () => reject(request.error);
    });
  }

  async read<T extends TableName>(table: T, id: string): Promise<DatabaseTables[T] | null> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([table], 'readonly');
      const store = transaction.objectStore(table);
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  }

  async update<T extends TableName>(table: T, data: DatabaseTables[T]): Promise<DatabaseTables[T]> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([table], 'readwrite');
      const store = transaction.objectStore(table);
      const request = store.put(data);

      request.onsuccess = () => resolve(data);
      request.onerror = () => reject(request.error);
    });
  }

  async delete<T extends TableName>(table: T, id: string): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([table], 'readwrite');
      const store = transaction.objectStore(table);
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getAll<T extends TableName>(table: T): Promise<DatabaseTables[T][]> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([table], 'readonly');
      const store = transaction.objectStore(table);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getByIndex<T extends TableName>(
    table: T, 
    indexName: string, 
    value: any
  ): Promise<DatabaseTables[T][]> {
    if (!this.db) throw new Error('Database not initialized');

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([table], 'readonly');
      const store = transaction.objectStore(table);
      const index = store.index(indexName);
      const request = index.getAll(value);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  // Méthodes spécialisées pour les projets
  async getProjectsByFolder(folderId?: string): Promise<Project[]> {
    if (folderId) {
      return this.getByIndex('projects', 'folderId', folderId);
    } else {
      const allProjects = await this.getAll('projects');
      return allProjects.filter(project => !project.folderId);
    }
  }

  async getStarredProjects(): Promise<Project[]> {
    return this.getByIndex('projects', 'isStarred', true);
  }

  async getRecentProjects(limit: number = 10): Promise<Project[]> {
    const allProjects = await this.getAll('projects');
    return allProjects
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      .slice(0, limit);
  }

  // Méthodes spécialisées pour les modèles
  async getTemplatesByCategory(category: string): Promise<Template[]> {
    return this.getByIndex('templates', 'category', category);
  }

  // Méthodes spécialisées pour l'activité récente
  async addActivity(activity: Omit<RecentActivity, 'id'>): Promise<RecentActivity> {
    const activityWithId: RecentActivity = {
      ...activity,
      id: generateActivityId()
    };
    return this.create('recentActivity', activityWithId);
  }

  async getRecentActivity(limit: number = 20): Promise<RecentActivity[]> {
    const allActivity = await this.getAll('recentActivity');
    return allActivity
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  // Méthodes pour les préférences utilisateur
  async getUserPreferences(): Promise<UserPreferences> {
    const preferences = await this.read('userPreferences', 'user_preferences');
    if (preferences) {
      return preferences;
    }

    // Créer des préférences par défaut
    const defaultPreferences: UserPreferences = {
      theme: 'system',
      language: 'fr',
      autoSave: true,
      gridEnabled: true,
      snapToGrid: true,
      showRulers: true,
      defaultZoom: 100,
      recentColors: [],
      recentFonts: []
    };

    await this.create('userPreferences', { 
      id: 'user_preferences', 
      ...defaultPreferences 
    } as any);
    
    return defaultPreferences;
  }

  async updateUserPreferences(preferences: Partial<UserPreferences>): Promise<UserPreferences> {
    const current = await this.getUserPreferences();
    const updated = { ...current, ...preferences };
    await this.update('userPreferences', { 
      id: 'user_preferences', 
      ...updated 
    } as any);
    return updated;
  }

  // Méthode pour nettoyer les anciennes activités
  async cleanOldActivity(daysToKeep: number = 30): Promise<void> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

    const allActivity = await this.getAll('recentActivity');
    const oldActivity = allActivity.filter(
      activity => new Date(activity.timestamp) < cutoffDate
    );

    for (const activity of oldActivity) {
      await this.delete('recentActivity', activity.id);
    }
  }

  // Méthode pour importer/exporter des données
  async exportData(): Promise<any> {
    const data: any = {};
    const tables: TableName[] = [
      'projects', 'folders', 'templates', 'brandAssets', 
      'appIntegrations', 'recentActivity', 'userPreferences'
    ];

    for (const table of tables) {
      data[table] = await this.getAll(table);
    }

    return data;
  }

  async importData(data: any): Promise<void> {
    const tables: TableName[] = Object.keys(data) as TableName[];

    for (const table of tables) {
      if (data[table] && Array.isArray(data[table])) {
        for (const item of data[table]) {
          await this.create(table, item);
        }
      }
    }
  }

  // Méthode pour vider la base de données
  async clearAll(): Promise<void> {
    if (!this.db) throw new Error('Database not initialized');

    const tables: TableName[] = [
      'projects', 'folders', 'templates', 'brandAssets', 
      'appIntegrations', 'recentActivity', 'userPreferences'
    ];

    for (const table of tables) {
      const transaction = this.db.transaction([table], 'readwrite');
      const store = transaction.objectStore(table);
      await new Promise<void>((resolve, reject) => {
        const request = store.clear();
        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
      });
    }
  }
}

// Instance singleton
export const database = new LocalDatabase();