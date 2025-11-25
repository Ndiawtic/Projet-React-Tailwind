// Dans pages/public/Home.jsx
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-indigo-700 text-white">
      <div className="text-center p-6">
        <h1 className="text-5xl font-bold mb-6">Bienvenue sur mon Portfolio</h1>
        <p className="text-xl mb-8">Développeur Full Stack passionné par la création d'applications web modernes</p>
        <div className="mt-8">
          <Link 
            to="/login" 
            className="bg-white text-indigo-700 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition text-lg"
          >
            Accéder à l'espace membre
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;