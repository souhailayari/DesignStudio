import { Plus, Upload, Palette, Type, Image, MoreVertical, Edit, Trash2, Copy, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BrandPage() {
  const [selectedColor, setSelectedColor] = useState('#6366F1');

  const brandKits = [
    {
      id: 1,
      name: 'Kit Principal',
      description: 'Identité visuelle principale de l\'entreprise',
      isDefault: true,
      logos: 3,
      colors: 5,
      fonts: 2,
      lastModified: '2 jours'
    },
    {
      id: 2,
      name: 'Kit Événementiel',
      description: 'Charte graphique pour les événements',
      isDefault: false,
      logos: 2,
      colors: 4,
      fonts: 3,
      lastModified: '1 semaine'
    }
  ];

  const logos = [
    {
      id: 1,
      name: 'Logo Principal',
      type: 'PNG',
      size: '1.2 MB',
      dimensions: '500x200',
      url: 'https://images.unsplash.com/photo-1653922841869-58867b60d0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwdGVtcGxhdGV8ZW58MXx8fHwxNzU2ODc2NjU3fDA&ixlib=rb-4.1.0&q=80&w=300',
      isDefault: true
    },
    {
      id: 2,
      name: 'Logo Horizontal',
      type: 'SVG',
      size: '84 KB',
      dimensions: '800x200',
      url: 'https://images.unsplash.com/photo-1653922841869-58867b60d0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwdGVtcGxhdGV8ZW58MXx8fHwxNzU2ODc2NjU3fDA&ixlib=rb-4.1.0&q=80&w=300',
      isDefault: false
    },
    {
      id: 3,
      name: 'Logo Noir & Blanc',
      type: 'PNG',
      size: '890 KB',
      dimensions: '500x500',
      url: 'https://images.unsplash.com/photo-1653922841869-58867b60d0e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwdGVtcGxhdGV8ZW58MXx8fHwxNzU2ODc2NjU3fDA&ixlib=rb-4.1.0&q=80&w=300',
      isDefault: false
    }
  ];

  const colorPalettes = [
    {
      id: 1,
      name: 'Palette Principale',
      colors: ['#6366F1', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'],
      isDefault: true
    },
    {
      id: 2,
      name: 'Palette Secondaire',
      colors: ['#1F2937', '#374151', '#6B7280', '#9CA3AF', '#D1D5DB'],
      isDefault: false
    },
    {
      id: 3,
      name: 'Palette Accent',
      colors: ['#EF4444', '#F97316', '#EAB308', '#22C55E', '#3B82F6'],
      isDefault: false
    }
  ];

  const fonts = [
    {
      id: 1,
      name: 'Inter',
      category: 'Titres',
      weights: ['Regular', 'Medium', 'Bold'],
      isDefault: true,
      preview: 'Titre Principal'
    },
    {
      id: 2,
      name: 'Roboto',
      category: 'Corps de texte',
      weights: ['Regular', 'Medium'],
      isDefault: false,
      preview: 'Texte de contenu'
    },
    {
      id: 3,
      name: 'Poppins',
      category: 'Sous-titres',
      weights: ['Regular', 'SemiBold'],
      isDefault: false,
      preview: 'Sous-titre'
    }
  ];

  const ColorPicker = ({ color, onChange }: { color: string; onChange: (color: string) => void }) => (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div 
          className="w-16 h-16 rounded-lg border border-border cursor-pointer"
          style={{ backgroundColor: color }}
          onClick={() => {
            const input = document.createElement('input');
            input.type = 'color';
            input.value = color;
            input.onchange = (e) => onChange((e.target as HTMLInputElement).value);
            input.click();
          }}
        />
        <div className="flex-1">
          <Label htmlFor="color-input">Code couleur</Label>
          <Input
            id="color-input"
            value={color}
            onChange={(e) => onChange(e.target.value)}
            placeholder="#6366F1"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        {/* En-tête */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Kit de Marque</h1>
            <p className="text-muted-foreground">
              Gérez votre identité visuelle et maintenez la cohérence de votre marque
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2">
              <Share2 className="h-4 w-4" />
              Partager le kit
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Nouveau kit
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Créer un nouveau kit de marque</DialogTitle>
                  <DialogDescription>
                    Organisez vos éléments de marque par projet ou thème
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="kit-name">Nom du kit</Label>
                    <Input id="kit-name" placeholder="Kit Événementiel" />
                  </div>
                  <div>
                    <Label htmlFor="kit-description">Description</Label>
                    <Textarea id="kit-description" placeholder="Description du kit de marque..." />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline">Annuler</Button>
                    <Button>Créer le kit</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Liste des kits de marque */}
        <section className="mb-8">
          <h2 className="mb-4">Mes kits de marque</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandKits.map((kit) => (
              <Card key={kit.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {kit.name}
                        {kit.isDefault && (
                          <Badge variant="secondary" className="text-xs">Par défaut</Badge>
                        )}
                      </CardTitle>
                      <CardDescription>{kit.description}</CardDescription>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Edit className="h-4 w-4 mr-2" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Copy className="h-4 w-4 mr-2" />
                          Dupliquer
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share2 className="h-4 w-4 mr-2" />
                          Partager
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{kit.logos} logos</span>
                    <span>{kit.colors} couleurs</span>
                    <span>{kit.fonts} polices</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Modifié il y a {kit.lastModified}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Éléments du kit principal */}
        <Tabs defaultValue="logos" className="space-y-6">
          <TabsList>
            <TabsTrigger value="logos" className="gap-2">
              <Image className="h-4 w-4" />
              Logos
            </TabsTrigger>
            <TabsTrigger value="colors" className="gap-2">
              <Palette className="h-4 w-4" />
              Couleurs
            </TabsTrigger>
            <TabsTrigger value="fonts" className="gap-2">
              <Type className="h-4 w-4" />
              Polices
            </TabsTrigger>
          </TabsList>

          {/* Section Logos */}
          <TabsContent value="logos" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2>Logos</h2>
              <Button className="gap-2">
                <Upload className="h-4 w-4" />
                Ajouter un logo
              </Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {logos.map((logo) => (
                <Card key={logo.id} className="overflow-hidden hover:shadow-md transition-shadow group">
                  <div className="aspect-square relative bg-gray-50">
                    <ImageWithFallback
                      src={logo.url}
                      alt={logo.name}
                      className="w-full h-full object-contain p-4"
                    />
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Télécharger</DropdownMenuItem>
                          <DropdownMenuItem>Dupliquer</DropdownMenuItem>
                          <DropdownMenuItem>Renommer</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">Supprimer</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    {logo.isDefault && (
                      <div className="absolute top-2 left-2">
                        <Badge variant="secondary" className="bg-white/90 text-xs">
                          Principal
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <h4 className="mb-2 truncate">{logo.name}</h4>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <div className="flex justify-between">
                        <span>Format:</span>
                        <span>{logo.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Taille:</span>
                        <span>{logo.size}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Dimensions:</span>
                        <span>{logo.dimensions}px</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Section Couleurs */}
          <TabsContent value="colors" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2>Palettes de couleurs</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Nouvelle palette
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Créer une palette de couleurs</DialogTitle>
                    <DialogDescription>
                      Ajoutez jusqu'à 8 couleurs à votre nouvelle palette
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="palette-name">Nom de la palette</Label>
                      <Input id="palette-name" placeholder="Palette Été" />
                    </div>
                    <div>
                      <Label>Couleur</Label>
                      <ColorPicker color={selectedColor} onChange={setSelectedColor} />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Annuler</Button>
                      <Button>Créer la palette</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div className="space-y-6">
              {colorPalettes.map((palette) => (
                <Card key={palette.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <h3>{palette.name}</h3>
                        {palette.isDefault && (
                          <Badge variant="secondary" className="text-xs">Principale</Badge>
                        )}
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Modifier</DropdownMenuItem>
                          <DropdownMenuItem>Dupliquer</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">Supprimer</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="flex gap-2">
                      {palette.colors.map((color, index) => (
                        <div key={index} className="flex-1">
                          <div 
                            className="w-full h-16 rounded-lg border border-border cursor-pointer hover:scale-105 transition-transform"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                          <p className="text-xs text-center mt-2 font-mono">{color}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Section Polices */}
          <TabsContent value="fonts" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2>Polices de caractères</h2>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Ajouter une police
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fonts.map((font) => (
                <Card key={font.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3>{font.name}</h3>
                          {font.isDefault && (
                            <Badge variant="secondary" className="text-xs">Principale</Badge>
                          )}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {font.category}
                        </Badge>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Modifier</DropdownMenuItem>
                          <DropdownMenuItem>Supprimer</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="mb-4">
                      <p className="text-2xl mb-2" style={{ fontFamily: font.name }}>
                        {font.preview}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Graisses: {font.weights.join(', ')}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      abcdefghijklmnopqrstuvwxyz<br />
                      ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                      0123456789
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}