import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { AuthModal } from './AuthModal';
import { 
  Palette, 
  Users, 
  Download, 
  Smartphone, 
  Sparkles, 
  Globe,
  ArrowRight,
  Play,
  Star,
  Check
} from 'lucide-react';

export const WelcomePage: React.FC = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'signup'>('signup');

  const features = [
    {
      icon: Palette,
      title: "Outils de design intuitifs",
      description: "Créez des designs professionnels avec nos outils simples et puissants"
    },
    {
      icon: Users,
      title: "Collaboration en temps réel",
      description: "Travaillez en équipe sur vos projets avec des commentaires et partage instantané"
    },
    {
      icon: Download,
      title: "Export multi-formats",
      description: "Téléchargez vos créations en PNG, JPG, PDF ou SVG"
    },
    {
      icon: Smartphone,
      title: "Responsive et mobile",
      description: "Accédez à vos projets depuis n'importe quel appareil"
    },
    {
      icon: Sparkles,
      title: "IA intégrée",
      description: "Laissez l'intelligence artificielle vous assister dans vos créations"
    },
    {
      icon: Globe,
      title: "Modèles professionnels",
      description: "Des milliers de modèles pour tous vos besoins créatifs"
    }
  ];

  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Designer graphique",
      comment: "Cette plateforme a révolutionné ma façon de travailler. Simple et puissante !",
      rating: 5
    },
    {
      name: "Thomas Martin",
      role: "Directeur marketing",
      comment: "Parfait pour créer rapidement des visuels de qualité professionnelle.",
      rating: 5
    },
    {
      name: "Sophie Laurent",
      role: "Entrepreneur",
      comment: "La collaboration en temps réel est un vrai plus pour notre équipe.",
      rating: 5
    }
  ];

  const handleAuthAction = (type: 'signin' | 'signup') => {
    setAuthModalTab(type);
    setShowAuthModal(true);
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/10">
        {/* Hero Section */}
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Nouveau : IA générative intégrée
            </Badge>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Créez des designs
              <br />
              extraordinaires
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              La plateforme de design collaborative qui transforme vos idées en créations 
              professionnelles. Simple pour les débutants, puissante pour les experts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button 
                size="lg" 
                className="text-lg px-8 py-3"
                onClick={() => handleAuthAction('signup')}
              >
                Commencer gratuitement
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-3"
                onClick={() => handleAuthAction('signin')}
              >
                <Play className="mr-2 h-5 w-5" />
                Démo interactive
              </Button>
            </div>
            
            <p className="text-sm text-muted-foreground">
              Gratuit pour toujours • Pas de carte bancaire requise
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Tout ce dont vous avez besoin</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Des outils professionnels pensés pour simplifier votre processus créatif
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Ce que disent nos utilisateurs</h2>
            <p className="text-lg text-muted-foreground">
              Plus de 50,000 créatifs nous font confiance
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.comment}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Pricing Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Tarifs transparents</h2>
            <p className="text-lg text-muted-foreground">
              Commencez gratuitement, évoluez selon vos besoins
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-bold text-lg mb-2">Gratuit</h3>
                <div className="text-3xl font-bold mb-4">0€<span className="text-sm text-muted-foreground">/mois</span></div>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />3 projets actifs</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Modèles de base</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Export PNG/JPG</li>
                </ul>
                <Button className="w-full" onClick={() => handleAuthAction('signup')}>
                  Commencer gratuitement
                </Button>
              </CardContent>
            </Card>

            <Card className="p-6 border-primary">
              <CardContent className="p-0">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-lg">Pro</h3>
                  <Badge>Populaire</Badge>
                </div>
                <div className="text-3xl font-bold mb-4">9€<span className="text-sm text-muted-foreground">/mois</span></div>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Projets illimités</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Tous les modèles</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Export tous formats</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />IA générative</li>
                </ul>
                <Button className="w-full" onClick={() => handleAuthAction('signup')}>
                  Essayer Pro
                </Button>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-bold text-lg mb-2">Équipe</h3>
                <div className="text-3xl font-bold mb-4">19€<span className="text-sm text-muted-foreground">/mois</span></div>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Tout Pro inclus</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Collaboration avancée</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Gestion d'équipe</li>
                  <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Support prioritaire</li>
                </ul>
                <Button variant="outline" className="w-full" onClick={() => handleAuthAction('signup')}>
                  Contacter l'équipe
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Prêt à commencer ?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Rejoignez des milliers de créatifs qui utilisent déjà notre plateforme
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="text-lg px-8 py-3"
                onClick={() => handleAuthAction('signup')}
              >
                Créer mon compte gratuit
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8 py-3"
                onClick={() => handleAuthAction('signin')}
              >
                J'ai déjà un compte
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal d'authentification */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        defaultTab={authModalTab}
      />
    </>
  );
};