import { database } from './database';
import { 
  Project, 
  Template, 
  BrandAsset, 
  AppIntegration,
  BrandColor,
  BrandFont,
  BrandLogo 
} from '../types/database';

// Données de démonstration pour les modèles
const sampleTemplates: Template[] = [
  {
    id: 'template_1',
    name: 'Présentation Professionnelle',
    description: 'Modèle élégant pour présentations d\'entreprise',
    category: 'Présentation',
    thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'color', value: '#ffffff' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    tags: ['professionnel', 'entreprise', 'moderne'],
    isPremium: false,
    createdAt: new Date('2024-01-15'),
    dimensions: { width: 1920, height: 1080 }
  },
  {
    id: 'template_2',
    name: 'Post Instagram Moderne',
    description: 'Design tendance pour réseaux sociaux',
    category: 'Réseaux sociaux',
    thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'gradient', value: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    tags: ['instagram', 'social', 'coloré'],
    isPremium: true,
    createdAt: new Date('2024-01-20'),
    dimensions: { width: 1080, height: 1080 }
  },
  {
    id: 'template_3',
    name: 'Flyer Événement',
    description: 'Template parfait pour vos événements',
    category: 'Marketing',
    thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'color', value: '#1a1a1a' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    tags: ['flyer', 'événement', 'marketing'],
    isPremium: false,
    createdAt: new Date('2024-01-25'),
    dimensions: { width: 210, height: 297 }
  },
  {
    id: 'template_4',
    name: 'Logo Minimaliste',
    description: 'Design simple et épuré pour votre marque',
    category: 'Logo',
    thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'color', value: '#f8f9fa' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    tags: ['logo', 'minimaliste', 'branding'],
    isPremium: true,
    createdAt: new Date('2024-02-01'),
    dimensions: { width: 500, height: 500 }
  },
  {
    id: 'template_5',
    name: 'Infographie Données',
    description: 'Visualisez vos données de manière attractive',
    category: 'Infographie',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'color', value: '#ffffff' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    tags: ['infographie', 'données', 'business'],
    isPremium: false,
    createdAt: new Date('2024-02-05'),
    dimensions: { width: 800, height: 1200 }
  }
];

// Données de démonstration pour les assets de marque
const sampleBrandAssets: BrandAsset[] = [
  // Couleurs
  {
    id: 'color_1',
    type: 'color',
    name: 'Bleu Principal',
    data: {
      hex: '#2563eb',
      rgb: { r: 37, g: 99, b: 235 },
      isPrimary: true
    } as BrandColor,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: 'color_2',
    type: 'color',
    name: 'Vert Secondaire',
    data: {
      hex: '#16a34a',
      rgb: { r: 22, g: 163, b: 74 },
      isPrimary: false
    } as BrandColor,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: 'color_3',
    type: 'color',
    name: 'Gris Neutre',
    data: {
      hex: '#6b7280',
      rgb: { r: 107, g: 114, b: 128 },
      isPrimary: false
    } as BrandColor,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },

  // Polices
  {
    id: 'font_1',
    type: 'font',
    name: 'Inter',
    data: {
      fontFamily: 'Inter',
      variants: ['regular', 'medium', 'semibold', 'bold'],
      source: 'google'
    } as BrandFont,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: 'font_2',
    type: 'font',
    name: 'Playfair Display',
    data: {
      fontFamily: 'Playfair Display',
      variants: ['regular', 'bold'],
      source: 'google'
    } as BrandFont,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },

  // Logos
  {
    id: 'logo_1',
    type: 'logo',
    name: 'Logo Principal',
    data: {
      url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop',
      type: 'primary',
      format: 'png'
    } as BrandLogo,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  }
];

// Données de démonstration pour les intégrations d'apps
const sampleAppIntegrations: AppIntegration[] = [
  {
    id: 'app_unsplash',
    name: 'Unsplash',
    description: 'Photos libres de droits haute qualité',
    category: 'Photos',
    isInstalled: true,
    config: {
      apiKey: 'demo_key',
      enabled: true
    }
  },
  {
    id: 'app_giphy',
    name: 'GIPHY',
    description: 'GIFs et autocollants animés',
    category: 'Animations',
    isInstalled: false
  },
  {
    id: 'app_google_fonts',
    name: 'Google Fonts',
    description: 'Bibliothèque de polices Google',
    category: 'Typographie',
    isInstalled: true,
    config: {
      enabled: true
    }
  },
  {
    id: 'app_dropbox',
    name: 'Dropbox',
    description: 'Stockage et synchronisation de fichiers',
    category: 'Stockage',
    isInstalled: false
  },
  {
    id: 'app_google_drive',
    name: 'Google Drive',
    description: 'Stockage cloud Google',
    category: 'Stockage',
    isInstalled: false
  },
  {
    id: 'app_figma',
    name: 'Figma',
    description: 'Importer des designs depuis Figma',
    category: 'Design',
    isInstalled: false
  },
  {
    id: 'app_pixabay',
    name: 'Pixabay',
    description: 'Images et vidéos gratuites',
    category: 'Photos',
    isInstalled: false
  },
  {
    id: 'app_pexels',
    name: 'Pexels',
    description: 'Photos et vidéos gratuites',
    category: 'Photos',
    isInstalled: false
  }
];

// Projets d'exemple
const sampleProjects: Project[] = [
  {
    id: 'project_1',
    name: 'Présentation Q1 2024',
    description: 'Rapport trimestriel pour l\'équipe direction',
    type: 'presentation',
    thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'color', value: '#ffffff' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-20'),
    isStarred: true,
    tags: ['business', 'rapport', 'Q1'],
    dimensions: { width: 1920, height: 1080 }
  },
  {
    id: 'project_2',
    name: 'Campagne Instagram Printemps',
    description: 'Série de posts pour la collection printemps',
    type: 'social-media',
    thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'gradient', value: 'linear-gradient(45deg, #ff9a9e 0%, #fecfef 100%)' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    createdAt: new Date('2024-02-10'),
    updatedAt: new Date('2024-02-18'),
    isStarred: false,
    tags: ['instagram', 'printemps', 'mode'],
    dimensions: { width: 1080, height: 1080 }
  },
  {
    id: 'project_3',
    name: 'Logo Startup TechCorp',
    description: 'Identité visuelle pour nouvelle startup',
    type: 'logo',
    thumbnail: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=300&h=200&fit=crop',
    canvas: {
      elements: [],
      background: { type: 'color', value: '#f8f9fa' },
      zoom: 100,
      position: { x: 0, y: 0 }
    },
    createdAt: new Date('2024-02-05'),
    updatedAt: new Date('2024-02-15'),
    isStarred: true,
    tags: ['logo', 'startup', 'tech'],
    dimensions: { width: 500, height: 500 }
  }
];

export async function seedDatabase(): Promise<void> {
  try {
    // Vérifier si des données existent déjà
    const existingTemplates = await database.getAll('templates');
    if (existingTemplates.length > 0) {
      console.log('Database already has data, skipping seed');
      return;
    }

    console.log('Seeding database with sample data...');

    // Ajouter les modèles
    for (const template of sampleTemplates) {
      await database.create('templates', template);
    }

    // Ajouter les assets de marque
    for (const asset of sampleBrandAssets) {
      await database.create('brandAssets', asset);
    }

    // Ajouter les intégrations d'apps
    for (const app of sampleAppIntegrations) {
      await database.create('appIntegrations', app);
    }

    // Ajouter les projets d'exemple
    for (const project of sampleProjects) {
      await database.create('projects', project);
    }

    // Ajouter quelques activités récentes
    const activities = [
      {
        type: 'project_created' as const,
        projectId: 'project_1',
        message: 'Nouveau projet "Présentation Q1 2024" créé',
        timestamp: new Date('2024-02-15T10:30:00')
      },
      {
        type: 'template_used' as const,
        templateId: 'template_1',
        message: 'Modèle "Présentation Professionnelle" utilisé',
        timestamp: new Date('2024-02-18T14:15:00')
      },
      {
        type: 'project_edited' as const,
        projectId: 'project_2',
        message: 'Projet "Campagne Instagram Printemps" modifié',
        timestamp: new Date('2024-02-18T16:45:00')
      },
      {
        type: 'brand_updated' as const,
        message: 'Nouvelle couleur "Bleu Principal" ajoutée à la marque',
        timestamp: new Date('2024-02-20T09:20:00')
      }
    ];

    for (const activity of activities) {
      await database.addActivity(activity);
    }

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  }
}

export async function resetDatabase(): Promise<void> {
  try {
    console.log('Resetting database...');
    await database.clearAll();
    await seedDatabase();
    console.log('Database reset successfully!');
  } catch (error) {
    console.error('Error resetting database:', error);
    throw error;
  }
}