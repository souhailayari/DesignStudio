import { Search, Bell, User, Users, Database, UserPlus, LogIn } from 'lucide-react';
import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { DatabaseInfo } from './DatabaseInfo';
import { UserProfile } from './UserProfile';
import { AuthModal } from './AuthModal';
import { useAuth } from '../contexts/AuthContext';
import { useIsMobile } from './ui/use-mobile';

export function Header() {
  const [showDatabaseInfo, setShowDatabaseInfo] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'signup'>('signin');
  const { user, isAuthenticated } = useAuth();
  const isMobile = useIsMobile();

  const handleAuthAction = (type: 'signin' | 'signup') => {
    setAuthModalTab(type);
    setShowAuthModal(true);
  };

  return (
    <>
      <header className={`border-b border-border bg-background flex items-center justify-between ${
        isMobile ? 'h-14 px-4' : 'h-16 px-6'
      }`}>
      {/* Barre de recherche globale */}
      <div className={`flex-1 ${isMobile ? 'max-w-none mr-2' : 'max-w-2xl mx-8'}`}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder={isMobile ? "Rechercher..." : "Rechercher un modèle, un design, un dossier ou une image..."}
            className={`pl-10 bg-input-background border-0 ${isMobile ? 'h-9' : 'h-10'}`}
          />
        </div>
      </div>

      {/* Actions à droite */}
      <div className={`flex items-center ${isMobile ? 'gap-2' : 'gap-3'}`}>
        {isAuthenticated ? (
          <>
            {/* Bouton Collaboratif - masqué sur mobile */}
            {!isMobile && (
              <Button variant="outline" size="sm" className="gap-2">
                <Users className="h-4 w-4" />
                Partager
              </Button>
            )}

            {/* Notifications */}
            <div className="relative">
              <Button variant="ghost" size={isMobile ? "sm" : "sm"} className="relative">
                <Bell className="h-4 w-4" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-destructive text-destructive-foreground">
                  3
                </Badge>
              </Button>
            </div>

            {/* Profil utilisateur */}
            <UserProfile />
          </>
        ) : (
          <>
            {/* Boutons d'authentification pour les utilisateurs non connectés */}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => handleAuthAction('signin')}
              className="gap-2"
            >
              <LogIn className="h-4 w-4" />
              {!isMobile && "Connexion"}
            </Button>
            
            <Button 
              variant="default" 
              size="sm" 
              onClick={() => handleAuthAction('signup')}
              className="gap-2"
            >
              <UserPlus className="h-4 w-4" />
              {!isMobile && "Inscription"}
            </Button>
          </>
        )}

        {/* Base de données - toujours visible pour le dev */}
        {isAuthenticated && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Database className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setShowDatabaseInfo(true)}>
                <Database className="h-4 w-4 mr-2" />
                Base de données
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>

    {/* Modal d'informations de base de données */}
    <Dialog open={showDatabaseInfo} onOpenChange={setShowDatabaseInfo}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>Gestion de la base de données</DialogTitle>
          <DialogDescription>
            Informations et actions de gestion pour la base de données locale
          </DialogDescription>
        </DialogHeader>
        <DatabaseInfo />
      </DialogContent>
    </Dialog>

    {/* Modal d'authentification */}
    <AuthModal 
      isOpen={showAuthModal} 
      onClose={() => setShowAuthModal(false)}
      defaultTab={authModalTab}
    />
    </>
  );
}