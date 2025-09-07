// Fonction pour créer des utilisateurs de test
export const seedTestUsers = () => {
  const existingUsers = localStorage.getItem('canva_users');
  
  // Ne pas écraser les utilisateurs existants
  if (existingUsers) {
    return;
  }

  const testUsers = [
    {
      id: 'user_test_1',
      email: 'test@example.com',
      password: 'password123',
      name: 'Utilisateur Test',
      createdAt: new Date().toISOString()
    },
    {
      id: 'user_demo_1',
      email: 'demo@canva.com',
      password: 'demo123',
      name: 'Marie Dupont',
      createdAt: new Date().toISOString()
    },
    {
      id: 'user_admin_1',
      email: 'admin@canva.com',
      password: 'admin123',
      name: 'Admin Canva',
      createdAt: new Date().toISOString()
    }
  ];

  localStorage.setItem('canva_users', JSON.stringify(testUsers));
  
  console.log('🔐 Utilisateurs de test créés:');
  console.log('📧 test@example.com / password123');
  console.log('📧 demo@canva.com / demo123');
  console.log('📧 admin@canva.com / admin123');
};

// Fonction pour nettoyer les données d'authentification
export const clearAuthData = () => {
  localStorage.removeItem('canva_user');
  localStorage.removeItem('canva_session');
  localStorage.removeItem('canva_users');
  console.log('🧹 Données d\'authentification nettoyées');
};

// Fonction pour obtenir des statistiques des utilisateurs
export const getAuthStats = () => {
  const users = JSON.parse(localStorage.getItem('canva_users') || '[]');
  const currentUser = localStorage.getItem('canva_user');
  const currentSession = localStorage.getItem('canva_session');
  
  return {
    totalUsers: users.length,
    isLoggedIn: !!currentUser,
    currentUser: currentUser ? JSON.parse(currentUser) : null,
    sessionValid: currentSession ? (() => {
      try {
        const session = JSON.parse(currentSession);
        const now = new Date().getTime();
        return now < session.expiresAt;
      } catch {
        return false;
      }
    })() : false
  };
};