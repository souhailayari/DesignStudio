/**
 * Génère un ID unique pour les entités de la base de données
 */
export function generateId(prefix?: string): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  return prefix ? `${prefix}_${timestamp}_${random}` : `${timestamp}_${random}`;
}

/**
 * Génère un ID unique pour les projets
 */
export function generateProjectId(): string {
  return generateId('project');
}

/**
 * Génère un ID unique pour les dossiers
 */
export function generateFolderId(): string {
  return generateId('folder');
}

/**
 * Génère un ID unique pour les templates
 */
export function generateTemplateId(): string {
  return generateId('template');
}

/**
 * Génère un ID unique pour les assets de marque
 */
export function generateAssetId(): string {
  return generateId('asset');
}

/**
 * Génère un ID unique pour les activités
 */
export function generateActivityId(): string {
  return generateId('activity');
}