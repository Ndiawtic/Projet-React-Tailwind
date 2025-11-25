// Dans components/layout/Header.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    // La redirection sera gérée par le composant ProtectedRoute
  };

  return (
    <header className="bg-indigo-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Mon Portfolio
        </Link>
        {user && (
          <div className="flex items-center space-x-4">
            <span>Bonjour, {user.name}</span>
            {user.role === 'admin' && (
              <Link 
                to="/admin" 
                className="hover:underline"
              >
                Tableau de bord
              </Link>
            )}
            <Link 
              to="/mon-compte" 
              className="hover:underline"
            >
              Mon compte
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-white text-indigo-600 rounded hover:bg-gray-100 font-medium"
            >
              Déconnexion
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;