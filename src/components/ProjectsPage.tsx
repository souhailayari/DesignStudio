import { Search, Filter, Grid, List, FolderPlus, Upload, MoreVertical, Folder as FolderIcon, Clock, User, Share2, Download, Copy, Trash2, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useProjects } from '../hooks/useDatabase';
import { Project, Folder } from '../types/database';
import { toast } from 'sonner@2.0.3';
import { useIsMobile } from './ui/use-mobile';

interface ProjectsPageProps {
  onSectionChange: (section: string, data?: any) => void;
}

export function ProjectsPage({ onSectionChange }: ProjectsPageProps) {
  const isMobile = useIsMobile();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('modified');
  const [filterBy, setFilterBy] = useState('all');

  const {
    projects,
    folders,
    isLoading,
    error,
    updateProject,
    deleteProject,
    createFolder
  } = useProjects();

  const handleStarProject = async (project: Project) => {
    const updated = await updateProject({
      ...project,
      isStarred: !project.isStarred
    });
    if (updated) {
      toast.success(updated.isStarred ? 'Projet ajouté aux favoris' : 'Projet retiré des favoris');
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    const success = await deleteProject(projectId);
    if (success) {
      toast.success('Projet supprimé avec succès');
    } else {
      toast.error('Erreur lors de la suppression du projet');
    }
  };

  const handleCreateFolder = async () => {
    const folder = await createFolder({
      name: 'Nouveau dossier',
      description: 'Description du dossier'
    });
    if (folder) {
      toast.success('Dossier créé avec succès');
    }
  };

  // Fonction pour formater la date de modification
  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor(diff / (1000 * 60));

    if (days > 0) {
      return days === 1 ? '1 jour' : `${days} jours`;
    } else if (hours > 0) {
      return hours === 1 ? '1 heure' : `${hours} heures`;
    } else if (minutes > 0) {
      return minutes === 1 ? '1 minute' : `${minutes} minutes`;
    } else {
      return 'À l\'instant';
    }
  };

  // Filtrer et trier les projets
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    if (filterBy === 'starred') {
      return matchesSearch && project.isStarred;
    }
    
    return matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'created':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'type':
        return a.type.localeCompare(b.type);
      default: // modified
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    }
  });

  const ProjectCard = ({ project }: { project: Project }) => (
    <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow group">
      <div className="aspect-square relative">
        <ImageWithFallback
          src={project.thumbnail || 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop'}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="sm" className="bg-white/90 hover:bg-white">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onSectionChange('editor', project)}>
                Ouvrir
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStarProject(project)}>
                <Star className={`h-4 w-4 mr-2 ${project.isStarred ? 'fill-current' : ''}`} />
                {project.isStarred ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Copy className="h-4 w-4 mr-2" />
                Dupliquer
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 className="h-4 w-4 mr-2" />
                Partager
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download className="h-4 w-4 mr-2" />
                Télécharger
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => handleDeleteProject(project.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Supprimer
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {project.isStarred && (
          <div className="absolute top-2 left-2">
            <Badge variant="secondary" className="bg-white/90 text-xs">
              <Star className="h-3 w-3 mr-1 fill-current" />
              Favori
            </Badge>
          </div>
        )}
      </div>
      <CardContent className="p-4">
        <h4 className="mb-2 truncate">{project.name}</h4>
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
          <Badge variant="secondary" className="text-xs capitalize">
            {project.type.replace('-', ' ')}
          </Badge>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatDate(new Date(project.updatedAt))}
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <User className="h-3 w-3" />
          Vous
        </div>
      </CardContent>
    </Card>
  );

  const FolderCard = ({ folder }: { folder: Folder }) => {
    const projectsInFolder = projects.filter(p => p.folderId === folder.id);
    const colors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    return (
      <Card className="cursor-pointer hover:shadow-md transition-shadow p-6">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-lg ${folder.color || randomColor} flex items-center justify-center`}>
            <FolderIcon className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h4 className="mb-1">{folder.name}</h4>
            <p className="text-sm text-muted-foreground">
              {projectsInFolder.length} éléments • Modifié il y a {formatDate(new Date(folder.updatedAt))}
            </p>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Ouvrir</DropdownMenuItem>
              <DropdownMenuItem>Renommer</DropdownMenuItem>
              <DropdownMenuItem>Partager</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Supprimer</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </Card>
    );
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className={`max-w-7xl mx-auto ${isMobile ? 'p-4' : 'p-8'}`}>
        {/* En-tête avec recherche et filtres */}
        <div className={`flex ${isMobile ? 'flex-col gap-4' : 'items-center justify-between'} mb-6`}>
          <h1 className={isMobile ? 'text-xl' : ''}>Mes Projets</h1>
          <div className={`flex ${isMobile ? 'justify-between' : 'items-center gap-4'}`}>
            <Button variant="outline" className="gap-2" onClick={handleCreateFolder} size={isMobile ? "sm" : "default"}>
              <FolderPlus className="h-4 w-4" />
              {isMobile ? 'Dossier' : 'Nouveau dossier'}
            </Button>
            <Button variant="outline" className="gap-2" size={isMobile ? "sm" : "default"}>
              <Upload className="h-4 w-4" />
              Importer
            </Button>
          </div>
        </div>

        {/* Barre de recherche et filtres */}
        <div className={`flex ${isMobile ? 'flex-col gap-3' : 'items-center gap-4'} mb-6`}>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={isMobile ? "Rechercher..." : "Rechercher dans mes projets..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          {isMobile ? (
            <div className="flex gap-2">
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Filtrer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="starred">Favoris</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Trier" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modified">Récents</SelectItem>
                  <SelectItem value="created">Créés</SelectItem>
                  <SelectItem value="name">Nom</SelectItem>
                  <SelectItem value="type">Type</SelectItem>
                </SelectContent>
              </Select>
            </div>
          ) : (
            <>
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous</SelectItem>
                  <SelectItem value="starred">Favoris</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modified">Dernière modification</SelectItem>
                  <SelectItem value="created">Date de création</SelectItem>
                  <SelectItem value="name">Nom</SelectItem>
                  <SelectItem value="type">Type</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </>
          )}
        </div>

        {/* Onglets de contenu */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className={isMobile ? 'grid grid-cols-3 w-full' : ''}>
            <TabsTrigger value="all">Tous</TabsTrigger>
            <TabsTrigger value="folders">{isMobile ? 'Dossiers' : 'Dossiers'}</TabsTrigger>
            <TabsTrigger value="designs">Designs</TabsTrigger>
            {!isMobile && (
              <>
                <TabsTrigger value="images">Images</TabsTrigger>
                <TabsTrigger value="videos">Vidéos</TabsTrigger>
              </>
            )}
          </TabsList>

          <TabsContent value="all" className="space-y-8">
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-muted-foreground">Chargement des projets...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 mb-4">Erreur: {error}</p>
                <Button variant="outline" onClick={() => window.location.reload()}>
                  Réessayer
                </Button>
              </div>
            ) : (
              <>
                {/* Dossiers */}
                {folders.length > 0 && (
                  <section>
                    <h2 className="mb-4">Dossiers</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {folders.map((folder) => (
                        <FolderCard key={folder.id} folder={folder} />
                      ))}
                    </div>
                  </section>
                )}

                {/* Designs récents */}
                <section>
                  <h2 className="mb-4">
                    Designs récents {filteredProjects.length > 0 && `(${filteredProjects.length})`}
                  </h2>
                  {filteredProjects.length > 0 ? (
                    <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6' : 'grid-cols-1'}`}>
                      {filteredProjects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground mb-4">
                        {searchTerm ? 'Aucun projet trouvé pour cette recherche' : 'Aucun projet créé pour le moment'}
                      </p>
                      <Button onClick={() => onSectionChange('create')}>
                        Créer votre premier projet
                      </Button>
                    </div>
                  )}
                </section>
              </>
            )}
          </TabsContent>

          <TabsContent value="folders">
            {folders.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {folders.map((folder) => (
                  <FolderCard key={folder.id} folder={folder} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Aucun dossier créé pour le moment</p>
                <Button variant="outline" onClick={handleCreateFolder}>
                  <FolderPlus className="h-4 w-4 mr-2" />
                  Créer un dossier
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="designs">
            {filteredProjects.length > 0 ? (
              <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6' : 'grid-cols-1'}`}>
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">Aucun design trouvé</p>
                <Button onClick={() => onSectionChange('create')}>
                  Créer un nouveau design
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="images">
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune image importée pour le moment</p>
              <Button className="mt-4" variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Importer des images
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="videos">
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucune vidéo importée pour le moment</p>
              <Button className="mt-4" variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Importer des vidéos
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}