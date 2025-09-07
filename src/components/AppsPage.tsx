import { Search, Star, Download, Zap, Image, Cloud, Users, Share2, Bot, Video, Music, Grid3X3, Filter, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AppsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [installedApps, setInstalledApps] = useState<number[]>([1, 3, 7]);

  const categories = [
    { id: 'all', label: 'Toutes', icon: Grid3X3 },
    { id: 'images', label: 'Images & Vidéos', icon: Image },
    { id: 'cloud', label: 'Cloud & Stockage', icon: Cloud },
    { id: 'ai', label: 'Outils IA', icon: Bot },
    { id: 'collaboration', label: 'Collaboration & Productivité', icon: Users },
    { id: 'social', label: 'Marketing & Social Media', icon: Share2 },
  ];

  const apps = [
    {
      id: 1,
      name: 'Unsplash',
      category: 'images',
      description: 'Accédez à des millions de photos gratuites haute qualité directement dans l\'éditeur',
      icon: '🖼️',
      rating: 4.8,
      downloads: '2.1M',
      developer: 'Unsplash Inc.',
      free: true,
      popular: true,
      featured: false,
      tags: ['Photos', 'Stock', 'Gratuit']
    },
    {
      id: 2,
      name: 'Remove.bg',
      category: 'ai',
      description: 'Supprimez automatiquement l\'arrière-plan de vos images en un clic grâce à l\'IA',
      icon: '✂️',
      rating: 4.9,
      downloads: '1.5M',
      developer: 'Kaleido AI',
      free: false,
      popular: true,
      featured: true,
      tags: ['IA', 'Retouche', 'Arrière-plan']
    },
    {
      id: 3,
      name: 'Google Drive',
      category: 'cloud',
      description: 'Importez et exportez vos designs directement depuis votre Google Drive',
      icon: '📁',
      rating: 4.7,
      downloads: '3.2M',
      developer: 'Google LLC',
      free: true,
      popular: true,
      featured: false,
      tags: ['Stockage', 'Sync', 'Cloud']
    },
    {
      id: 4,
      name: 'DALL-E',
      category: 'ai',
      description: 'Générez des images uniques à partir de descriptions textuelles avec l\'IA OpenAI',
      icon: '🎨',
      rating: 4.6,
      downloads: '890K',
      developer: 'OpenAI',
      free: false,
      popular: false,
      featured: true,
      tags: ['IA générative', 'Images', 'Créativité']
    },
    {
      id: 5,
      name: 'Slack',
      category: 'collaboration',
      description: 'Partagez vos designs et collaborez avec votre équipe directement dans Slack',
      icon: '💬',
      rating: 4.5,
      downloads: '1.2M',
      developer: 'Slack Technologies',
      free: true,
      popular: false,
      featured: false,
      tags: ['Communication', 'Équipe', 'Partage']
    },
    {
      id: 6,
      name: 'Instagram',
      category: 'social',
      description: 'Publiez vos créations directement sur Instagram sans quitter l\'application',
      icon: '📸',
      rating: 4.4,
      downloads: '2.8M',
      developer: 'Meta Platforms',
      free: true,
      popular: true,
      featured: false,
      tags: ['Réseaux sociaux', 'Publication', 'Marketing']
    },
    {
      id: 7,
      name: 'Dropbox',
      category: 'cloud',
      description: 'Synchronisez vos fichiers et projets avec votre compte Dropbox',
      icon: '📦',
      rating: 4.6,
      downloads: '1.8M',
      developer: 'Dropbox Inc.',
      free: true,
      popular: false,
      featured: false,
      tags: ['Stockage', 'Sync', 'Backup']
    },
    {
      id: 8,
      name: 'ChatGPT Copywriter',
      category: 'ai',
      description: 'Générez du contenu marketing et des textes créatifs avec l\'IA ChatGPT',
      icon: '✍️',
      rating: 4.7,
      downloads: '650K',
      developer: 'OpenAI',
      free: false,
      popular: false,
      featured: true,
      tags: ['IA', 'Copywriting', 'Marketing']
    },
    {
      id: 9,
      name: 'Pexels Videos',
      category: 'images',
      description: 'Accédez à une vaste bibliothèque de vidéos stock gratuites pour vos projets',
      icon: '🎥',
      rating: 4.5,
      downloads: '920K',
      developer: 'Pexels GmbH',
      free: true,
      popular: false,
      featured: false,
      tags: ['Vidéos', 'Stock', 'Gratuit']
    },
    {
      id: 10,
      name: 'Spotify',
      category: 'images',
      description: 'Ajoutez de la musique à vos vidéos avec la bibliothèque Spotify',
      icon: '🎵',
      rating: 4.3,
      downloads: '1.1M',
      developer: 'Spotify AB',
      free: false,
      popular: false,
      featured: false,
      tags: ['Musique', 'Audio', 'Vidéo']
    }
  ];

  const toggleApp = (appId: number) => {
    setInstalledApps(prev => 
      prev.includes(appId) 
        ? prev.filter(id => id !== appId)
        : [...prev, appId]
    );
  };

  const AppCard = ({ app }: { app: typeof apps[0] }) => {
    const isInstalled = installedApps.includes(app.id);

    return (
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">{app.icon}</div>
              <div>
                <CardTitle className="flex items-center gap-2">
                  {app.name}
                  {app.featured && (
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                      <Zap className="h-3 w-3 mr-1" />
                      En vedette
                    </Badge>
                  )}
                  {app.popular && (
                    <Badge variant="secondary" className="text-xs">
                      <Star className="h-3 w-3 mr-1" />
                      Populaire
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>Par {app.developer}</CardDescription>
              </div>
            </div>
            <div className="text-right text-sm text-muted-foreground">
              <div className="flex items-center gap-1 mb-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                {app.rating}
              </div>
              <div className="flex items-center gap-1">
                <Download className="h-3 w-3" />
                {app.downloads}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            {app.description}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {app.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {!app.free && (
                <Badge variant="secondary" className="text-xs">
                  Premium
                </Badge>
              )}
              <Button
                variant={isInstalled ? "secondary" : "default"}
                size="sm"
                onClick={() => toggleApp(app.id)}
                className={isInstalled ? "gap-2" : ""}
              >
                {isInstalled ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Installé
                  </>
                ) : (
                  "Installer"
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const filteredApps = apps.filter(app =>
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="mb-2">Applications</h1>
          <p className="text-muted-foreground">
            Découvrez des intégrations puissantes pour enrichir votre expérience créative
          </p>
        </div>

        {/* Statistiques d'installation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary mb-2">{installedApps.length}</div>
              <p className="text-sm text-muted-foreground">Applications installées</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary mb-2">{apps.length}</div>
              <p className="text-sm text-muted-foreground">Applications disponibles</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl font-bold text-primary mb-2">{apps.filter(a => a.free).length}</div>
              <p className="text-sm text-muted-foreground">Applications gratuites</p>
            </CardContent>
          </Card>
        </div>

        {/* Barre de recherche et filtres */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher une application..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Trier par" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les apps</SelectItem>
              <SelectItem value="installed">Installées</SelectItem>
              <SelectItem value="popular">Populaires</SelectItem>
              <SelectItem value="featured">En vedette</SelectItem>
              <SelectItem value="free">Gratuites</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filtres
          </Button>
        </div>

        {/* Section apps en vedette */}
        <section className="mb-12">
          <h2 className="mb-6">Applications en vedette</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apps.filter(app => app.featured).map((app) => (
              <AppCard key={app.id} app={app} />
            ))}
          </div>
        </section>

        {/* Onglets par catégorie */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            {categories.map((category) => (
              <TabsTrigger key={category.id} value={category.id} className="gap-2 text-xs">
                <category.icon className="h-4 w-4" />
                {category.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="space-y-6">
              <div className="flex items-center justify-between">
                <h2>
                  {category.id === 'all' ? 'Toutes les applications' : category.label}
                </h2>
                <div className="text-sm text-muted-foreground">
                  {(category.id === 'all' ? filteredApps : filteredApps.filter(a => a.category === category.id)).length} applications
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {(category.id === 'all' ? filteredApps : filteredApps.filter(a => a.category === category.id)).map((app) => (
                  <AppCard key={app.id} app={app} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}