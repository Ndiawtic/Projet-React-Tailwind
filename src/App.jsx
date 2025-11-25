import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './pages/auth/Login';
import Dashboard from './pages/admin/Dashboard';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import Header from './components/layout/Header';
import Unauthorized from './pages/errors/Unauthorized';
import Home from './pages/public/Home';


function App() {
  return (
    <Router>
      <AuthProvider>
        <Header />
        <div className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            
            {/* Route protégée pour l'admin */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute requiredRole="admin">
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            
            {/* Route protégée pour les utilisateurs standards */}
            // Dans App.jsx, remplacez la route /mon-compte par :
            <Route
              path="/mon-compte"
              element={
                <ProtectedRoute>
                  <div className="container mx-auto p-6">
                    <h1 className="text-3xl font-bold mb-6">Mon Esppace Personnel</h1>
                    
                    <div className="bg-white shadow rounded-lg p-6 mb-6">
                      <h2 className="text-xl font-semibold mb-4">Mes Informations</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-600">Nom complet</p>
                          <p className="font-medium">John Doe</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Email</p>
                          <p className="font-medium">john.doe@example.com</p>
                        </div>
                        <div>
                          <p className="text-gray-600">Rôle</p>
                          <p className="font-medium">Utilisateur standard</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white shadow rounded-lg p-6 mb-6">
                      <h2 className="text-xl font-semibold mb-4">Mes Projets Récents</h2>
                      <div className="space-y-4">
                        <div className="border-b pb-4">
                          <h3 className="font-medium">Projet Alpha</h3>
                          <p className="text-sm text-gray-600">En cours - 75% complété</p>
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                          </div>
                        </div>
                        <div className="border-b pb-4">
                          <h3 className="font-medium">Projet Bêta</h3>
                          <p className="text-sm text-gray-600">Terminé</p>
                          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                            <div className="bg-green-500 h-2.5 rounded-full" style={{ width: '100%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white shadow rounded-lg p-6">
                      <h2 className="text-xl font-semibold mb-4">Mes Compétences</h2>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-gray-700">Développement Frontend</span>
                            <span className="text-sm text-gray-500">85%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: '85%' }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="text-gray-700">Développement Backend</span>
                            <span className="text-sm text-gray-500">75%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-indigo-600 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
