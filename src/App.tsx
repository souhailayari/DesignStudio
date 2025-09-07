import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { HomePage } from "./components/HomePage";
import { ProjectsPage } from "./components/ProjectsPage";
import { TemplatesPage } from "./components/TemplatesPage";
import { BrandPage } from "./components/BrandPage";
import { AppsPage } from "./components/AppsPage";
import { EditorPage } from "./components/EditorPage";
import { CreateProjectModal } from "./components/CreateProjectModal";
import { WelcomePage } from "./components/WelcomePage";
import { DatabaseProvider } from "./contexts/DatabaseContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Toaster } from "./components/Toaster";
import { useIsMobile } from "./components/ui/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "./components/ui/sheet";
import { Button } from "./components/ui/button";
import { Menu } from "lucide-react";

function AppContent() {
  const [activeSection, setActiveSection] = useState("home");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editorData, setEditorData] = useState<any>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();
  const isMobile = useIsMobile();

  // Afficher un écran de chargement pendant la vérification de l'authentification
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Chargement...</p>
        </div>
      </div>
    );
  }

  // Afficher la page de bienvenue si l'utilisateur n'est pas authentifié
  if (!isAuthenticated) {
    return <WelcomePage />;
  }

  const handleSectionChange = (section: string, data?: any) => {
    if (section === "create") {
      setShowCreateModal(true);
    } else if (section === "editor") {
      setEditorData(data);
      setActiveSection("editor");
    } else {
      setActiveSection(section);
    }
    // Fermer le menu mobile après navigation
    if (isMobile) {
      setMobileMenuOpen(false);
    }
  };

  const handleCreateProject = (projectData: any) => {
    setEditorData(projectData);
    setActiveSection("editor");
  };

  const renderContent = () => {
    switch (activeSection) {
      case "home":
        return (
          <HomePage onSectionChange={handleSectionChange} />
        );
      case "projects":
        return (
          <ProjectsPage onSectionChange={handleSectionChange} />
        );
      case "templates":
        return (
          <TemplatesPage
            onSectionChange={handleSectionChange}
          />
        );
      case "brand":
        return <BrandPage />;
      case "apps":
        return <AppsPage />;
      case "editor":
        return (
          <EditorPage
            projectData={editorData}
            onSectionChange={handleSectionChange}
          />
        );
      default:
        return (
          <HomePage onSectionChange={handleSectionChange} />
        );
    }
  };

  return (
    <DatabaseProvider>
      <div className="flex h-screen bg-background">
        {/* Desktop Sidebar - masquée dans l'éditeur et sur mobile */}
        {activeSection !== "editor" && !isMobile && (
          <Sidebar
            activeSection={activeSection}
            onSectionChange={handleSectionChange}
          />
        )}

        <div className="flex-1 flex flex-col min-h-0">
          {/* Header - masqué dans l'éditeur */}
          {activeSection !== "editor" && (
            <div className="flex-shrink-0">
              <Header />
              {/* Bouton menu mobile */}
              {isMobile && (
                <div className="border-b bg-background p-2">
                  <Sheet
                    open={mobileMenuOpen}
                    onOpenChange={setMobileMenuOpen}
                  >
                    <SheetTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mr-2"
                      >
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">
                          Ouvrir le menu
                        </span>
                      </Button>
                    </SheetTrigger>
                    <SheetContent
                      side="left"
                      className="w-64 p-0"
                    >
                      <SheetTitle className="sr-only">
                        Menu de navigation
                      </SheetTitle>
                      <SheetDescription className="sr-only">
                        Menu principal de navigation de
                        l'application
                      </SheetDescription>
                      <Sidebar
                        activeSection={activeSection}
                        onSectionChange={handleSectionChange}
                        isMobile={true}
                      />
                    </SheetContent>
                  </Sheet>
                </div>
              )}
            </div>
          )}

          {/* Contenu principal */}
          <div className="flex-1 overflow-y-auto">
            {renderContent()}
          </div>
        </div>

        {/* Modal de création de projet */}
        <CreateProjectModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onCreateProject={handleCreateProject}
          onSectionChange={handleSectionChange}
        />

        <Toaster />
      </div>
    </DatabaseProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}