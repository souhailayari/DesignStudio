import { 
  Download, Share2, Play, MoreVertical, ZoomIn, ZoomOut, Undo, Redo, 
  Layout, Shapes, Upload, Type, Image, Video, Volume2, Palette, Grid3X3,
  Plus, Copy, Trash2, AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline
} from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EditorPageProps {
  projectData?: {
    projectId?: number;
    name?: string;
    templateId?: number;
    templateName?: string;
    type?: string;
  };
  onSectionChange: (section: string) => void;
}

export function EditorPage({ projectData, onSectionChange }: EditorPageProps) {
  const [zoom, setZoom] = useState(100);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [projectName, setProjectName] = useState(
    projectData?.name || projectData?.templateName || 'Nouveau projet'
  );
  const [shareEmail, setShareEmail] = useState('');
  const [elementX, setElementX] = useState('');
  const [elementY, setElementY] = useState('');
  const [elementWidth, setElementWidth] = useState('');
  const [elementHeight, setElementHeight] = useState('');

  const sidebarTabs = [
    { id: 'templates', label: 'Modèles', icon: Layout },
    { id: 'elements', label: 'Éléments', icon: Shapes },
    { id: 'uploads', label: 'Téléversements', icon: Upload },
    { id: 'text', label: 'Texte', icon: Type },
    { id: 'photos', label: 'Photos', icon: Image },
    { id: 'videos', label: 'Vidéos', icon: Video },
    { id: 'audio', label: 'Audio', icon: Volume2 },
    { id: 'styles', label: 'Styles', icon: Palette },
    { id: 'apps', label: 'Applis', icon: Grid3X3 },
  ];

  const templates = [
    { id: 1, name: 'Template Moderne', thumbnail: 'https://images.unsplash.com/photo-1693045181254-08462917f681?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN1bWUlMjB0ZW1wbGF0ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NTY4NzY2NTN8MA&ixlib=rb-4.1.0&q=80&w=200' },
    { id: 2, name: 'Template Créatif', thumbnail: 'https://images.unsplash.com/photo-1657974361095-4d5f3fb381fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NpYWwlMjBtZWRpYSUyMHRlbXBsYXRlfGVufDF8fHx8MTc1Njg3NjY2MHww&ixlib=rb-4.1.0&q=80&w=200' },
    { id: 3, name: 'Template Pro', thumbnail: 'https://images.unsplash.com/photo-1653922841869-58867b60d0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwdGVtcGxhdGV8ZW58MXx8fHwxNzU2ODc2NjU3fDA&ixlib=rb-4.1.0&q=80&w=200' },
  ];

  const elements = [
    { id: 'rectangle', name: 'Rectangle', icon: '⬜', category: 'Formes' },
    { id: 'circle', name: 'Cercle', icon: '⭕', category: 'Formes' },
    { id: 'triangle', name: 'Triangle', icon: '🔺', category: 'Formes' },
    { id: 'line', name: 'Ligne', icon: '📏', category: 'Formes' },
    { id: 'arrow', name: 'Flèche', icon: '➡️', category: 'Formes' },
    { id: 'star', name: 'Étoile', icon: '⭐', category: 'Formes' },
  ];

  const photos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU2ODA3MjE4fDA&ixlib=rb-4.1.0&q=80&w=200' },
    { id: 2, url: 'https://images.unsplash.com/photo-1695634184273-334faca3538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHByZXNlbnRhdGlvbiUyMGRlc2lnbnxlbnwxfHx8fDE3NTY4NzY1NjV8MA&ixlib=rb-4.1.0&q=80&w=200' },
    { id: 3, url: 'https://images.unsplash.com/photo-1718670013921-2f144aba173a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNhcmQlMjBkZXNpZ258ZW58MXx8fHwxNzU2ODc2NTY4fDA&ixlib=rb-4.1.0&q=80&w=200' },
  ];

  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98FB98', '#F4A460'];

  return (
    <div className="flex h-screen bg-background">
      {/* Barre latérale gauche - Outils */}
      <div className="w-72 border-r border-border bg-card flex flex-col">
        <div className="p-4 border-b border-border">
          <h3>Outils de création</h3>
        </div>
        
        <Tabs defaultValue="templates" className="flex-1 flex flex-col">
          {/* Navigation par icônes dans une grille 3x3 */}
          <div className="p-3 border-b border-border">
            <TabsList className="h-auto p-1 bg-muted/30 grid grid-cols-3 gap-1">
              {sidebarTabs.map((tab) => (
                <TabsTrigger 
                  key={tab.id} 
                  value={tab.id} 
                  className="flex flex-col items-center gap-1 p-3 h-auto text-xs data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                >
                  <tab.icon className="h-5 w-5" />
                  <span className="text-[10px] leading-tight text-center">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <div className="flex-1 overflow-auto">
            <TabsContent value="templates" className="p-4 space-y-4 mt-0">
              <div className="grid grid-cols-2 gap-3">
                {templates.map((template) => (
                  <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-2">
                      <div className="aspect-[3/4] mb-2">
                        <ImageWithFallback
                          src={template.thumbnail}
                          alt={template.name}
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                      <p className="text-xs text-center truncate">{template.name}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="elements" className="p-4 space-y-4 mt-0">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm mb-3">Formes de base</h4>
                  <div className="grid grid-cols-3 gap-2">
                    {elements.map((element) => (
                      <Button
                        key={element.id}
                        variant="outline"
                        className="h-16 flex flex-col gap-1"
                      >
                        <span className="text-lg">{element.icon}</span>
                        <span className="text-xs">{element.name}</span>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="uploads" className="p-4 space-y-4 mt-0">
              <div className="text-center py-8">
                <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-4">
                  Glissez vos fichiers ici ou cliquez pour parcourir
                </p>
                <Button>Téléverser des fichiers</Button>
              </div>
            </TabsContent>

            <TabsContent value="text" className="p-4 space-y-4 mt-0">
              <div className="space-y-3">
                <Button className="w-full justify-start h-12 text-left">
                  <div>
                    <div className="font-bold">Ajouter un titre</div>
                    <div className="text-xs text-muted-foreground">Titre principal</div>
                  </div>
                </Button>
                <Button variant="outline" className="w-full justify-start h-12 text-left">
                  <div>
                    <div className="font-medium">Ajouter un sous-titre</div>
                    <div className="text-xs text-muted-foreground">Sous-titre</div>
                  </div>
                </Button>
                <Button variant="outline" className="w-full justify-start h-12 text-left">
                  <div>
                    <div>Ajouter du texte</div>
                    <div className="text-xs text-muted-foreground">Paragraphe</div>
                  </div>
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="photos" className="p-4 space-y-4 mt-0">
              <div className="grid grid-cols-2 gap-3">
                {photos.map((photo) => (
                  <Card key={photo.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-1">
                      <div className="aspect-square">
                        <ImageWithFallback
                          src={photo.url}
                          alt="Photo stock"
                          className="w-full h-full object-cover rounded"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="videos" className="p-4 space-y-4 mt-0">
              <div className="text-center py-8">
                <Video className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  Bibliothèque de vidéos disponible
                </p>
              </div>
            </TabsContent>

            <TabsContent value="audio" className="p-4 space-y-4 mt-0">
              <div className="text-center py-8">
                <Volume2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  Bibliothèque audio disponible
                </p>
              </div>
            </TabsContent>

            <TabsContent value="styles" className="p-4 space-y-4 mt-0">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm mb-3">Couleurs</h4>
                  <div className="grid grid-cols-4 gap-2">
                    {colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-12 h-12 rounded-lg border border-border cursor-pointer hover:scale-105 transition-transform"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="apps" className="p-4 space-y-4 mt-0">
              <div className="text-center py-8">
                <Grid3X3 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-4">
                  Applications installées
                </p>
                <Button onClick={() => onSectionChange('apps')}>
                  Parcourir les apps
                </Button>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>

      {/* Zone centrale - Éditeur */}
      <div className="flex-1 flex flex-col">
        {/* Barre supérieure */}
        <div className="h-14 border-b border-border bg-card px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => onSectionChange('home')}
              className="text-muted-foreground hover:text-foreground"
            >
              ← Retour
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <Input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-48 h-8 text-sm border-0 bg-transparent focus:bg-input-background focus:border focus:border-border rounded-md"
            />
          </div>

          <div className="flex items-center gap-1">
            {/* Groupe Historique */}
            <div className="flex items-center">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <Undo className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <Redo className="h-4 w-4" />
              </Button>
            </div>
            
            <Separator orientation="vertical" className="h-6 mx-2" />
            
            {/* Groupe Zoom */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <ZoomOut className="h-4 w-4" />
              </Button>
              <span className="text-sm w-12 text-center font-medium">{zoom}%</span>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <ZoomIn className="h-4 w-4" />
              </Button>
            </div>

            <Separator orientation="vertical" className="h-6 mx-2" />
            
            {/* Groupe Actions */}
            <div className="flex items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 h-8">
                    <Share2 className="h-4 w-4" />
                    Partager
                  </Button>
                </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Partager le projet</DialogTitle>
                  <DialogDescription>
                    Invitez des collaborateurs ou générez un lien de partage
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm">Inviter par email</label>
                    <Input 
                      placeholder="email@exemple.com" 
                      value={shareEmail}
                      onChange={(e) => setShareEmail(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm">Droits d'accès</label>
                    <Select defaultValue="edit">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="edit">Peut modifier</SelectItem>
                        <SelectItem value="comment">Peut commenter</SelectItem>
                        <SelectItem value="view">Lecture seule</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button className="w-full">Envoyer l'invitation</Button>
                </div>
              </DialogContent>
              </Dialog>

              <Button variant="outline" size="sm" className="gap-2 h-8">
                <Play className="h-4 w-4" />
                Présenter
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" className="gap-2 h-8">
                    <Download className="h-4 w-4" />
                    Télécharger
                  </Button>
                </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>PNG (Image)</DropdownMenuItem>
                <DropdownMenuItem>JPG (Image)</DropdownMenuItem>
                <DropdownMenuItem>PDF (Document)</DropdownMenuItem>
                <DropdownMenuItem>SVG (Vectoriel)</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>MP4 (Vidéo)</DropdownMenuItem>
                <DropdownMenuItem>GIF (Animation)</DropdownMenuItem>
              </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Dupliquer</DropdownMenuItem>
                  <DropdownMenuItem>Renommer</DropdownMenuItem>
                  <DropdownMenuItem>Historique des versions</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">Supprimer</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Canvas */}
        <div className="flex-1 bg-muted/20 p-8 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg" style={{ width: '800px', height: '600px' }}>
            <div className="w-full h-full border-2 border-dashed border-muted-foreground/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="mb-2">Votre canvas de création</h3>
                <p className="text-muted-foreground">
                  Commencez par ajouter des éléments depuis la barre latérale
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Barre inférieure - Pages */}
        <div className="h-16 border-t border-border bg-card px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Page:</span>
              <Badge variant="secondary">{currentPage} / 1</Badge>
            </div>
            <Button size="sm" variant="outline" className="gap-2">
              <Plus className="h-4 w-4" />
              Ajouter une page
            </Button>
          </div>
          
          <div className="text-xs text-muted-foreground">
            Sauvegarde automatique activée
          </div>
        </div>
      </div>

      {/* Panneau des propriétés (conditionnel) */}
      {selectedElement && (
        <div className="w-72 border-l border-border bg-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3>Propriétés</h3>
            <Button variant="ghost" size="sm" onClick={() => setSelectedElement(null)}>
              ×
            </Button>
          </div>
          
          {/* Propriétés de l'élément sélectionné */}
          <div className="space-y-4">
            <div>
              <label className="text-sm">Position</label>
              <div className="grid grid-cols-2 gap-2">
                <Input 
                  placeholder="X" 
                  className="h-8" 
                  value={elementX}
                  onChange={(e) => setElementX(e.target.value)}
                />
                <Input 
                  placeholder="Y" 
                  className="h-8" 
                  value={elementY}
                  onChange={(e) => setElementY(e.target.value)}
                />
              </div>
            </div>
            
            <div>
              <label className="text-sm">Taille</label>
              <div className="grid grid-cols-2 gap-2">
                <Input 
                  placeholder="Largeur" 
                  className="h-8" 
                  value={elementWidth}
                  onChange={(e) => setElementWidth(e.target.value)}
                />
                <Input 
                  placeholder="Hauteur" 
                  className="h-8" 
                  value={elementHeight}
                  onChange={(e) => setElementHeight(e.target.value)}
                />
              </div>
            </div>

            {selectedElement === 'text' && (
              <>
                <div>
                  <label className="text-sm">Police</label>
                  <Select defaultValue="inter">
                    <SelectTrigger className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inter">Inter</SelectItem>
                      <SelectItem value="roboto">Roboto</SelectItem>
                      <SelectItem value="poppins">Poppins</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <label className="text-sm">Taille</label>
                  <Slider defaultValue={[16]} max={72} min={8} step={1} />
                </div>

                <div>
                  <label className="text-sm">Style</label>
                  <div className="flex gap-1">
                    <Button variant="outline" size="sm">
                      <Bold className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Italic className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Underline className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <label className="text-sm">Alignement</label>
                  <div className="flex gap-1">
                    <Button variant="outline" size="sm">
                      <AlignLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <AlignCenter className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <AlignRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="text-sm">Opacité</label>
              <Slider defaultValue={[100]} max={100} min={0} step={1} />
            </div>

            <Separator />

            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 gap-2">
                <Copy className="h-4 w-4" />
                Dupliquer
              </Button>
              <Button variant="outline" size="sm" className="text-destructive gap-2">
                <Trash2 className="h-4 w-4" />
                Supprimer
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}