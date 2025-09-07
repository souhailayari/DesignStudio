import { FileText, Presentation, Instagram, Video, Globe, ImageIcon, CreditCard, FileImage, Monitor, Smartphone, Tablet } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useProjects, useTemplates } from '../hooks/useDatabase';
import { Template } from '../types/database';
import { toast } from 'sonner@2.0.3';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (projectData: any) => void;
  onSectionChange?: (section: string) => void;
}

export function CreateProjectModal({ isOpen, onClose, onCreateProject, onSectionChange }: CreateProjectModalProps) {
  const [customWidth, setCustomWidth] = useState('');
  const [customHeight, setCustomHeight] = useState('');
  const [customUnit, setCustomUnit] = useState('px');
  const [isCreating, setIsCreating] = useState(false);

  const { createProject } = useProjects();
  const { templates } = useTemplates();

  const standardFormats = [
    { id: 'document', name: 'Document', icon: FileText, dimensions: { width: 210, height: 297 }, type: 'document' as const, category: 'Document' },
    { id: 'presentation', name: 'Présentation', icon: Presentation, dimensions: { width: 1920, height: 1080 }, type: 'presentation' as const, category: 'Diaporama' },
    { id: 'instagram-post', name: 'Publication Instagram', icon: Instagram, dimensions: { width: 1080, height: 1080 }, type: 'social-media' as const, category: 'Réseaux sociaux' },
    { id: 'instagram-story', name: 'Story Instagram', icon: Smartphone, dimensions: { width: 1080, height: 1920 }, type: 'social-media' as const, category: 'Réseaux sociaux' },
    { id: 'facebook-post', name: 'Publication Facebook', icon: Monitor, dimensions: { width: 1200, height: 630 }, type: 'social-media' as const, category: 'Réseaux sociaux' },
    { id: 'business-card', name: 'Carte de visite', icon: CreditCard, dimensions: { width: 85, height: 55 }, type: 'print' as const, category: 'Impression' },
    { id: 'flyer', name: 'Flyer', icon: FileImage, dimensions: { width: 148, height: 210 }, type: 'print' as const, category: 'Impression' },
    { id: 'poster', name: 'Affiche', icon: ImageIcon, dimensions: { width: 297, height: 420 }, type: 'print' as const, category: 'Impression' },
    { id: 'banner', name: 'Bannière Web', icon: Globe, dimensions: { width: 1920, height: 500 }, type: 'website' as const, category: 'Web' },
    { id: 'video', name: 'Vidéo', icon: Video, dimensions: { width: 1920, height: 1080 }, type: 'video' as const, category: 'Vidéo' },
    { id: 'logo', name: 'Logo', icon: ImageIcon, dimensions: { width: 500, height: 500 }, type: 'logo' as const, category: 'Logo' },
  ];

  const handleCreateBlank = async (format: typeof standardFormats[0]) => {
    try {
      setIsCreating(true);
      
      const project = await createProject({
        name: `Nouveau ${format.name}`,
        type: format.type,
        canvas: {
          elements: [],
          background: { type: 'color', value: '#ffffff' },
          zoom: 100,
          position: { x: 0, y: 0 }
        },
        dimensions: format.dimensions,
        isStarred: false,
        tags: [format.category.toLowerCase()]
      });

      if (project) {
        onCreateProject(project);
        toast.success(`Nouveau projet "${project.name}" créé avec succès`);
        onClose();
      }
    } catch (error) {
      toast.error('Erreur lors de la création du projet');
    } finally {
      setIsCreating(false);
    }
  };

  const handleCreateCustom = async () => {
    const width = parseInt(customWidth);
    const height = parseInt(customHeight);
    
    if (!width || !height || width <= 0 || height <= 0) {
      toast.error('Veuillez entrer des dimensions valides.');
      return;
    }

    try {
      setIsCreating(true);
      
      const project = await createProject({
        name: `Projet personnalisé ${width}×${height}`,
        type: 'custom',
        canvas: {
          elements: [],
          background: { type: 'color', value: '#ffffff' },
          zoom: 100,
          position: { x: 0, y: 0 }
        },
        dimensions: { width, height },
        isStarred: false,
        tags: ['personnalisé']
      });

      if (project) {
        onCreateProject(project);
        toast.success(`Nouveau projet créé avec succès`);
        onClose();
      }
    } catch (error) {
      toast.error('Erreur lors de la création du projet');
    } finally {
      setIsCreating(false);
    }
  };

  const handleUseTemplate = async (template: Template) => {
    try {
      setIsCreating(true);
      
      const project = await createProject({
        name: `${template.name} - Copie`,
        type: template.category === 'Présentation' ? 'presentation' : 
              template.category === 'Réseaux sociaux' ? 'social-media' :
              template.category === 'Logo' ? 'logo' :
              template.category === 'Marketing' ? 'print' : 'document',
        canvas: template.canvas,
        dimensions: template.dimensions,
        isStarred: false,
        tags: [...template.tags, 'depuis-modèle']
      });

      if (project) {
        onCreateProject(project);
        toast.success(`Projet créé à partir du modèle "${template.name}"`);
        onClose();
      }
    } catch (error) {
      toast.error('Erreur lors de la création du projet');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Créer un nouveau projet</DialogTitle>
          <DialogDescription>
            Choisissez un format vierge ou commencez avec un modèle.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="blank" className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="blank">Design vierge</TabsTrigger>
            <TabsTrigger value="template">À partir d’un modèle</TabsTrigger>
          </TabsList>

          <TabsContent value="blank" className="flex-1 overflow-auto">
            <div className="space-y-6">
              {/* Dimensions personnalisées */}
              <div className="space-y-4">
                <h3>Dimensions personnalisées</h3>
                <Card className="p-4">
                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <Label htmlFor="width">Largeur</Label>
                      <Input 
                        id="width" 
                        placeholder="800" 
                        value={customWidth}
                        onChange={(e) => setCustomWidth(e.target.value)}
                      />
                    </div>
                    <div className="flex-1">
                      <Label htmlFor="height">Hauteur</Label>
                      <Input 
                        id="height" 
                        placeholder="600" 
                        value={customHeight}
                        onChange={(e) => setCustomHeight(e.target.value)}
                      />
                    </div>
                    <div className="flex-1">
                      <Label htmlFor="unit">Unité</Label>
                      <select 
                        className="w-full h-10 px-3 border border-border rounded-md"
                        value={customUnit}
                        onChange={(e) => setCustomUnit(e.target.value)}
                      >
                        <option value="px">px</option>
                        <option value="mm">mm</option>
                        <option value="cm">cm</option>
                        <option value="in">in</option>
                      </select>
                    </div>
                    <Button 
                      onClick={handleCreateCustom}
                      disabled={isCreating}
                    >
                      {isCreating ? 'Création en cours...' : 'Créer'}
                    </Button>
                  </div>
                </Card>
              </div>

              {/* Formats standards */}
              <div className="space-y-4">
                <h3>Formats standards</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {standardFormats.map((format) => (
                    <Card 
                      key={format.id} 
                      className="cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => handleCreateBlank(format)}
                    >
                      <CardContent className="p-4 text-center">
                        <div className="mb-3">
                          <format.icon className="h-8 w-8 mx-auto text-primary" />
                        </div>
                        <h4 className="mb-1">{format.name}</h4>
                        <p className="text-xs text-muted-foreground mb-2">
                          {format.dimensions.width}×{format.dimensions.height}
                        </p>
                        <Badge variant="secondary" className="text-xs">
                          {format.category}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="template" className="flex-1 overflow-auto">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3>Modèles suggérés</h3>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => { 
                    onClose(); 
                    onSectionChange?.('templates'); 
                  }}
                >
                  Voir tous les modèles
                </Button>
              </div>
              
              {templates.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {templates.slice(0, 6).map((template) => (
                    <Card 
                      key={template.id} 
                      className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group"
                      onClick={() => handleUseTemplate(template)}
                    >
                      <div className="aspect-[3/4] relative">
                        <ImageWithFallback
                          src={template.thumbnail}
                          alt={template.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                        
                        {template.isPremium && (
                          <div className="absolute top-2 right-2">
                            <Badge className="bg-amber-500 text-white text-xs">
                              Pro
                            </Badge>
                          </div>
                        )}

                        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button className="w-full" size="sm" disabled={isCreating}>
                            {isCreating ? 'Création en cours...' : 'Utiliser ce modèle'}
                          </Button>
                        </div>
                      </div>
                      
                      <CardContent className="p-3">
                        <h4 className="truncate mb-1">{template.name}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {template.category}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Aucun modèle disponible.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}