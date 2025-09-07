export interface Project {
  id: string;
  name: string;
  description?: string;
  type: 'presentation' | 'social-media' | 'document' | 'video' | 'website' | 'print' | 'logo' | 'whiteboard' | 'custom';
  thumbnail?: string;
  canvas: CanvasData;
  createdAt: Date;
  updatedAt: Date;
  folderId?: string;
  isStarred: boolean;
  tags: string[];
  dimensions: {
    width: number;
    height: number;
  };
}

export interface CanvasData {
  elements: CanvasElement[];
  background: {
    type: 'color' | 'image' | 'gradient';
    value: string;
  };
  zoom: number;
  position: {
    x: number;
    y: number;
  };
}

export interface CanvasElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'line' | 'chart';
  position: {
    x: number;
    y: number;
  };
  size: {
    width: number;
    height: number;
  };
  rotation: number;
  opacity: number;
  locked: boolean;
  visible: boolean;
  data: any; // Données spécifiques au type d'élément
  style: ElementStyle;
}

export interface ElementStyle {
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: string;
  textAlign?: 'left' | 'center' | 'right';
  borderRadius?: number;
  shadow?: {
    x: number;
    y: number;
    blur: number;
    color: string;
  };
}

export interface Folder {
  id: string;
  name: string;
  description?: string;
  parentId?: string;
  createdAt: Date;
  updatedAt: Date;
  color?: string;
}

export interface Template {
  id: string;
  name: string;
  description?: string;
  category: string;
  thumbnail: string;
  canvas: CanvasData;
  tags: string[];
  isPremium: boolean;
  createdAt: Date;
  dimensions: {
    width: number;
    height: number;
  };
}

export interface BrandAsset {
  id: string;
  type: 'logo' | 'color' | 'font' | 'image';
  name: string;
  data: any;
  createdAt: Date;
  updatedAt: Date;
}

export interface BrandColor {
  id: string;
  name: string;
  hex: string;
  rgb: {
    r: number;
    g: number;
    b: number;
  };
  isPrimary: boolean;
}

export interface BrandFont {
  id: string;
  name: string;
  fontFamily: string;
  variants: string[];
  source: 'google' | 'custom' | 'system';
}

export interface BrandLogo {
  id: string;
  name: string;
  url: string;
  type: 'primary' | 'secondary' | 'icon' | 'wordmark';
  format: 'png' | 'svg' | 'jpg';
}

export interface AppIntegration {
  id: string;
  name: string;
  description: string;
  category: string;
  isInstalled: boolean;
  config?: any;
  apiKey?: string;
}

export interface RecentActivity {
  id: string;
  type: 'project_created' | 'project_edited' | 'template_used' | 'brand_updated';
  projectId?: string;
  templateId?: string;
  message: string;
  timestamp: Date;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  autoSave: boolean;
  gridEnabled: boolean;
  snapToGrid: boolean;
  showRulers: boolean;
  defaultZoom: number;
  recentColors: string[];
  recentFonts: string[];
}

// Types pour les opérations de base de données
export type DatabaseTables = {
  projects: Project;
  folders: Folder;
  templates: Template;
  brandAssets: BrandAsset;
  appIntegrations: AppIntegration;
  recentActivity: RecentActivity;
  userPreferences: UserPreferences;
};

export type TableName = keyof DatabaseTables;