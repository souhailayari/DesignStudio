import { FileText, Presentation, Instagram, Video, Globe, ImageIcon, CreditCard, FileImage, ArrowRight, Clock, Heart } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useIsMobile } from './ui/use-mobile';
import { toast } from 'sonner@2.0.3';

interface HomePageProps {
  onSectionChange: (section: string, data?: any) => void;
}

export function HomePage({ onSectionChange }: HomePageProps) {
  const isMobile = useIsMobile();
  
  const quickActions = [
    { id: 'cv', label: 'CV', icon: FileText, color: 'bg-blue-100 text-blue-700' },
    { id: 'presentation', label: 'Présentation', icon: Presentation, color: 'bg-green-100 text-green-700' },
    { id: 'instagram', label: 'Publication Instagram', icon: Instagram, color: 'bg-pink-100 text-pink-700' },
    { id: 'video', label: 'Vidéo', icon: Video, color: 'bg-purple-100 text-purple-700' },
    { id: 'website', label: 'Site Web', icon: Globe, color: 'bg-indigo-100 text-indigo-700' },
    { id: 'poster', label: 'Affiche', icon: ImageIcon, color: 'bg-orange-100 text-orange-700' },
    { id: 'business-card', label: 'Carte de visite', icon: CreditCard, color: 'bg-teal-100 text-teal-700' },
    { id: 'flyer', label: 'Flyer', icon: FileImage, color: 'bg-red-100 text-red-700' },
  ];

  const suggestions = [
    {
      id: 1,
      title: 'Reprendre là où vous vous êtes arrêté',
      description: 'Présentation Marketing – modifiée hier',
      image: 'https://images.unsplash.com/photo-1695634184273-334faca3538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHByZXNlbnRhdGlvbiUyMGRlc2lnbnxlbnwxfHx8fDE3NTY4NzY1NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      action: 'Continuer'
    },
    {
      id: 2,
      title: 'Nouveau modèle tendance',
      description: 'Modèle CV moderne pour 2024',
      image: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU2ODA3MjE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      action: 'Utiliser'
    },
    {
      id: 3,
      title: 'Idée créative',
      description: 'Carte de visite élégante et professionnelle',
      image: 'https://images.unsplash.com/photo-1718670013921-2f144aba173a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNhcmQlMjBkZXNpZ258ZW58MXx8fHwxNzU2ODc2NTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      action: 'Découvrir'
    }
  ];

  const recentDesigns = [
    { id: 1, name: 'Présentation Marketing Q4', type: 'Présentation', modified: '2 heures', thumbnail: 'https://images.unsplash.com/photo-1695634184273-334faca3538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHByZXNlbnRhdGlvbiUyMGRlc2lnbnxlbnwxfHx8fDE3NTY4NzY1NjV8MA&ixlib=rb-4.1.0&q=80&w=300' },
    { id: 2, name: 'CV - Version finale', type: 'CV', modified: '1 jour', thumbnail: 'https://images.unsplash.com/photo-1718220216044-006f43e3a9b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU2ODA3MjE4fDA&ixlib=rb-4.1.0&q=80&w=300' },
    { id: 3, name: 'Carte de visite - Design A', type: 'Carte de visite', modified: '3 jours', thumbnail: 'https://images.unsplash.com/photo-1718670013921-2f144aba173a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNhcmQlMjBkZXNpZ258ZW58MXx8fHwxNzU2ODc2NTY4fDA&ixlib=rb-4.1.0&q=80&w=300' },
    { id: 4, name: 'Post Instagram - Promo', type: 'Réseaux sociaux', modified: '5 jours', thumbnail: 'https://images.unsplash.com/photo-1695634184273-334faca3538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHByZXNlbnRhdGlvbiUyMGRlc2lnbnxlbnwxfHx8fDE3NTY4NzY1NjV8MA&ixlib=rb-4.1.0&q=80&w=300' },
  ];

  const handleQuickAction = (action: typeof quickActions[0]) => {
    try {
      onSectionChange('create');
      toast.success(`Création d'un nouveau ${action.label.toLowerCase()}`);
    } catch (error) {
      toast.error('Erreur lors de l\'ouverture de l\'éditeur');
    }
  };

  const handleSuggestionClick = (suggestion: typeof suggestions[0]) => {
    try {
      if (suggestion.action === 'Continuer') {
        onSectionChange('editor', { projectId: suggestion.id, name: suggestion.title });
        toast.success('Reprise du projet');
      } else if (suggestion.action === 'Utiliser') {
        onSectionChange('templates');
        toast.success('Redirection vers les modèles');
      } else {
        onSectionChange('templates');
        toast.success('Découverte des modèles');
      }
    } catch (error) {
      toast.error('Erreur lors de l\'action');
    }
  };

  const handleRecentDesignClick = (design: typeof recentDesigns[0]) => {
    try {
      onSectionChange('editor', { projectId: design.id, name: design.name });
      toast.success(`Ouverture du projet "${design.name}"`);
    } catch (error) {
      toast.error('Erreur lors de l\'ouverture du projet');
    }
  };

  const handleHeartClick = (e: React.MouseEvent, suggestion: typeof suggestions[0]) => {
    e.stopPropagation();
    toast.success(`"${suggestion.title}" ajouté aux favoris`);
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className={`max-w-7xl mx-auto space-y-8 ${isMobile ? 'p-4' : 'p-8 space-y-12'}`}>
        {/* Raccourcis rapides */}
        <section>
          <h2 className={`mb-4 ${isMobile ? 'mb-4' : 'mb-6'}`}>
            {isMobile ? 'Créer un design' : 'Que souhaitez-vous créer aujourd\'hui ?'}
          </h2>
          <div className={`grid gap-3 ${
            isMobile 
              ? 'grid-cols-2' 
              : 'grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4'
          }`}>
            {quickActions.map((action) => (
              <Card 
                key={action.id} 
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleQuickAction(action)}
              >
                <CardContent className={`text-center ${isMobile ? 'p-3' : 'p-4'}`}>
                  <div className={`rounded-lg ${action.color} flex items-center justify-center mx-auto mb-2 ${
                    isMobile ? 'w-10 h-10 mb-2' : 'w-12 h-12 mb-3'
                  }`}>
                    <action.icon className={isMobile ? 'h-5 w-5' : 'h-6 w-6'} />
                  </div>
                  <p className={isMobile ? 'text-xs' : 'text-sm'}>{action.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Suggestions personnalisées */}
        <section>
          <div className={`flex items-center justify-between mb-4 ${isMobile ? 'mb-4' : 'mb-6'}`}>
            <h2>Suggestions pour vous</h2>
            {!isMobile && (
              <Button 
                variant="ghost" 
                className="gap-2"
                onClick={() => onSectionChange('templates')}
              >
                Voir tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className={`grid gap-4 ${
            isMobile 
              ? 'grid-cols-1 gap-4' 
              : 'grid-cols-1 md:grid-cols-3 gap-6'
          }`}>
            {suggestions.map((suggestion) => (
              <Card 
                key={suggestion.id} 
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <div className={isMobile ? 'aspect-[4/3] relative' : 'aspect-video relative'}>
                  <ImageWithFallback
                    src={suggestion.image}
                    alt={suggestion.title}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute ${isMobile ? 'top-2 right-2' : 'top-3 right-3'}`}>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="bg-white/80 hover:bg-white"
                      onClick={(e) => handleHeartClick(e, suggestion)}
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <CardContent className={isMobile ? 'p-3' : 'p-4'}>
                  <h3 className={`mb-1 ${isMobile ? 'mb-1' : 'mb-2'}`}>{suggestion.title}</h3>
                  <p className={`text-muted-foreground mb-3 ${isMobile ? 'text-sm mb-3' : 'text-sm mb-4'}`}>
                    {suggestion.description}
                  </p>
                  <Button 
                    size="sm" 
                    className="w-full"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSuggestionClick(suggestion);
                    }}
                  >
                    {suggestion.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          {isMobile && (
            <div className="text-center mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2"
                onClick={() => onSectionChange('templates')}
              >
                Voir tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </section>

        {/* Designs récents */}
        <section>
          <div className={`flex items-center justify-between mb-4 ${isMobile ? 'mb-4' : 'mb-6'}`}>
            <h2>Designs récents</h2>
            {!isMobile && (
              <Button 
                variant="ghost" 
                className="gap-2"
                onClick={() => onSectionChange('projects')}
              >
                Voir tous les projets
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
          <div className={`grid gap-4 ${
            isMobile 
              ? 'grid-cols-2 gap-3' 
              : 'grid-cols-2 md:grid-cols-4 gap-6'
          }`}>
            {recentDesigns.map((design) => (
              <Card 
                key={design.id} 
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => handleRecentDesignClick(design)}
              >
                <div className="aspect-square relative">
                  <ImageWithFallback
                    src={design.thumbnail}
                    alt={design.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className={isMobile ? 'p-3' : 'p-4'}>
                  <h4 className="mb-1 truncate text-sm">{design.name}</h4>
                  <div className={`flex items-center justify-between text-muted-foreground ${
                    isMobile ? 'text-xs' : 'text-sm'
                  }`}>
                    <Badge variant="secondary" className="text-xs">
                      {design.type}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {design.modified}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          {isMobile && (
            <div className="text-center mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                className="gap-2"
                onClick={() => onSectionChange('projects')}
              >
                Voir tous les projets
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}