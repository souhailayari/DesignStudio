import { Search, Heart, Star, Crown, Filter } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTemplates } from '../hooks/useDatabase';
import { Template } from '../types/database';
import { toast } from 'sonner@2.0.3';

interface TemplatesPageProps {
  onSectionChange: (section: string, data?: any) => void;
}

export function TemplatesPage({ onSectionChange }: TemplatesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const { templates, isLoading, error, useTemplate } = useTemplates();

  const categories = [
    { id: 'for-you', label: 'Pour vous', description: 'Recommandations personnalisées' },
    { id: 'Présentation', label: 'Présentation', description: 'Présentations professionnelles' },
    { id: 'Réseaux sociaux', label: 'Réseaux sociaux', description: 'Posts Instagram, Facebook, TikTok' },
    { id: 'Marketing', label: 'Marketing', description: 'Flyers, brochures, bannières' },
    { id: 'Logo', label: 'Logo', description: 'Identités visuelles et logos' },
    { id: 'Infographie', label: 'Infographie', description: 'Visualisations de données' },
  ];

  const toggleFavorite = (templateId: string) => {
    setFavorites(prev => 
      prev.includes(templateId) 
        ? prev.filter(id => id !== templateId)
        : [...prev, templateId]
    );
  };

  const handleUseTemplate = async (template: Template) => {
    await useTemplate(template);
    onSectionChange('editor', { template });
    toast.success(`Modèle "${template.name}" ouvert dans l'éditeur`);
  };

  // Filtrer et trier les modèles
  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (selectedCategory === 'all') {
      return matchesSearch;
    }
    
    return matchesSearch && template.category === selectedCategory;
  });

  const TemplateCard = ({ template }: { template: Template }) => (
    <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group">
      <div className="aspect-[3/4] relative">
        <ImageWithFallback
          src={template.thumbnail}
          alt={template.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        
        {/* Badges en haut */}
        <div className="absolute top-2 left-2 flex gap-2">
          {template.isPremium && (
            <Badge className="bg-amber-500 text-white text-xs">
              <Crown className="h-3 w-3 mr-1" />
              Pro
            </Badge>
          )}
          <Badge variant="secondary" className="bg-white/90 text-xs">
            {template.category}
          </Badge>
        </div>

        {/* Bouton favori */}
        <div className="absolute top-2 right-2">
          <Button
            variant="ghost"
            size="sm"
            className="bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(template.id);
              toast.success(
                favorites.includes(template.id) 
                  ? `"${template.name}" retiré des favoris`
                  : `"${template.name}" ajouté aux favoris`
              );
            }}
          >
            <Heart 
              className={`h-4 w-4 ${favorites.includes(template.id) ? 'fill-red-500 text-red-500' : ''}`} 
            />
          </Button>
        </div>

        {/* Bouton utiliser */}
        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button 
            className="w-full"
            onClick={(e) => {
              e.stopPropagation();
              handleUseTemplate(template);
            }}
          >
            Utiliser ce modèle
          </Button>
        </div>
      </div>
      
      <CardContent className="p-3">
        <h4 className="truncate mb-1">{template.name}</h4>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <span>{template.dimensions.width}×{template.dimensions.height}</span>
          </div>
          <div className="flex items-center gap-1">
            {template.tags.slice(0, 2).map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-7xl mx-auto p-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="mb-2">Modèles</h1>
          <p className="text-muted-foreground">
            Découvrez des milliers de modèles professionnels pour tous vos projets
          </p>
        </div>

        {/* Barre de recherche et filtres */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un modèle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les catégories</SelectItem>
              <SelectItem value="Présentation">Présentation</SelectItem>
              <SelectItem value="Réseaux sociaux">Réseaux sociaux</SelectItem>
              <SelectItem value="Marketing">Marketing</SelectItem>
              <SelectItem value="Logo">Logo</SelectItem>
              <SelectItem value="Infographie">Infographie</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Trier par" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Plus récents</SelectItem>
              <SelectItem value="name">Nom</SelectItem>
              <SelectItem value="category">Catégorie</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filtres
          </Button>
        </div>

        {/* Contenu principal */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Chargement des modèles...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-500 mb-4">Erreur: {error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Réessayer
            </Button>
          </div>
        ) : (
          <Tabs defaultValue="for-you" className="space-y-6">
            <TabsList className="grid w-full grid-cols-6">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="text-xs">
                  {category.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="mb-2">{category.label}</h2>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>

                {/* Section modèles populaires */}
                {category.id === 'for-you' && (
                  <section className="mb-12">
                    <div className="flex items-center justify-between mb-6">
                      <h3>Modèles populaires</h3>
                      <Button variant="ghost">Voir tout</Button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                      {templates.slice(0, 5).map((template) => (
                        <TemplateCard key={template.id} template={template} />
                      ))}
                    </div>
                  </section>
                )}

                {/* Section tous les modèles */}
                <section>
                  <div className="flex items-center justify-between mb-6">
                    <h3>
                      {category.id === 'for-you' ? 'Tous les modèles' : `Modèles ${category.label}`}
                    </h3>
                    <div className="text-sm text-muted-foreground">
                      {category.id === 'for-you' 
                        ? filteredTemplates.length 
                        : filteredTemplates.filter(t => t.category === category.id).length
                      } modèles trouvés
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {(category.id === 'for-you' 
                      ? filteredTemplates 
                      : filteredTemplates.filter(t => t.category === category.id)
                    ).map((template) => (
                      <TemplateCard key={template.id} template={template} />
                    ))}
                  </div>
                  
                  {((category.id === 'for-you' ? filteredTemplates : filteredTemplates.filter(t => t.category === category.id)).length === 0) && (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">
                        {searchTerm 
                          ? 'Aucun modèle trouvé pour cette recherche' 
                          : `Aucun modèle disponible dans la catégorie ${category.label}`
                        }
                      </p>
                    </div>
                  )}
                </section>
              </TabsContent>
            ))}
          </Tabs>
        )}
      </div>
    </div>
  );
}