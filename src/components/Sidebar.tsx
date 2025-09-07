import { Plus, Home, FolderOpen, Layout, Palette, Grid3X3, Search, Bell, User, Users } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isMobile?: boolean;
}

export function Sidebar({ activeSection, onSectionChange, isMobile = false }: SidebarProps) {
  const navItems = [
    { id: 'create', label: 'Créer', icon: Plus, primary: true },
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'projects', label: 'Projets', icon: FolderOpen },
    { id: 'templates', label: 'Modèles', icon: Layout },
    { id: 'brand', label: 'Marque', icon: Palette },
    { id: 'apps', label: 'Applis', icon: Grid3X3 },
  ];

  return (
    <div className={cn(
      "bg-sidebar border-sidebar-border flex flex-col",
      isMobile ? "w-full h-full" : "w-64 border-r h-screen"
    )}>
      <div className={cn("p-6", isMobile && "pb-4")}>
        <h1 className="text-xl font-bold text-sidebar-foreground">DesignStudio</h1>
      </div>
      
      <nav className={cn("flex-1 px-4 space-y-2", isMobile && "pb-6")}>
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant={item.primary ? "default" : activeSection === item.id ? "secondary" : "ghost"}
            className={cn(
              "w-full justify-start gap-3",
              isMobile ? "h-14 text-base" : "h-12",
              item.primary && "bg-primary text-primary-foreground hover:bg-primary/90",
              !item.primary && activeSection === item.id && "bg-sidebar-accent text-sidebar-accent-foreground",
              !item.primary && activeSection !== item.id && "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
            onClick={() => onSectionChange(item.id)}
          >
            <item.icon className={cn("h-5 w-5", isMobile && "h-6 w-6")} />
            {item.label}
          </Button>
        ))}
      </nav>
    </div>
  );
}