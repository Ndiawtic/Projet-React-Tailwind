// Dans pages/admin/Dashboard.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectsList from './ProjectsList';
import SkillsList from './SkillsList';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Tableau de bord administrateur</h1>
      
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('projects')}
            className={`${
              activeTab === 'projects'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Projets
          </button>
          <button
            onClick={() => setActiveTab('skills')}
            className={`${
              activeTab === 'skills'
                ? 'border-indigo-500 text-indigo-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
          >
            Compétences
          </button>
        </nav>
      </div>

      {activeTab === 'projects' ? <ProjectsList /> : <SkillsList />}
    </div>
  );
};

export default Dashboard;