import { useState } from 'react';
import Modal from '../../components/ui/Modal';

const ProjectsList = () => {
  const [projects, setProjects] = useState([
    { 
      id: 1, 
      title: 'Site Portfolio', 
      description: 'Développement d\'un portfolio personnel avec React et Tailwind CSS', 
      status: 'Terminé',
      technologies: ['React', 'Tailwind CSS', 'Node.js'],
      date: 'Janvier 2024',
      url: 'https://example.com/portfolio',
      image: '/portfolio-screenshot.jpg'
    },
    { 
      id: 2, 
      title: 'Application de Gestion de Projets', 
      description: 'Application web pour la gestion de projets en équipe', 
      status: 'En cours',
      technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
      date: 'Mars 2024 - Présent',
      url: 'https://example.com/project-manager',
      image: '/project-manager-screenshot.jpg'
    },
  ]);

  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    status: 'En cours',
    technologies: [],
    date: '',
    url: '',
    image: ''
  });

  const openProjectDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleEditProject = (project, e) => {
    e.stopPropagation();
    setEditingProject({...project});
    setIsEditModalOpen(true);
  };

  const handleDeleteProject = (projectId, e) => {
    e.stopPropagation();
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      setProjects(projects.filter(project => project.id !== projectId));
    }
  };

  const handleUpdateProject = (e) => {
    e.preventDefault();
    setProjects(projects.map(project => 
      project.id === editingProject.id ? editingProject : project
    ));
    setIsEditModalOpen(false);
    setEditingProject(null);
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    const newId = Math.max(...projects.map(p => p.id), 0) + 1;
    setProjects([...projects, { ...newProject, id: newId }]);
    setIsAddModalOpen(false);
    setNewProject({
      title: '',
      description: '',
      status: 'En cours',
      technologies: [],
      date: '',
      url: '',
      image: ''
    });
  };

  const handleInputChange = (e, isNewProject = false) => {
    const { name, value } = e.target;
    const updateState = isNewProject ? setNewProject : setEditingProject;
    const currentState = isNewProject ? newProject : editingProject;
    
    updateState({
      ...currentState,
      [name]: name === 'technologies' ? value.split(',').map(tech => tech.trim()) : value
    });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Gestion des projets</h2>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Ajouter un projet
        </button>
      </div>
      
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {projects.map((project) => (
            <li 
              key={project.id} 
              className="px-4 py-4 sm:px-6 hover:bg-gray-50 cursor-pointer"
              onClick={() => openProjectDetails(project)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{project.title}</h3>
                  <p className="text-sm text-gray-500">{project.description}</p>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    project.status === 'Terminé' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  } mt-2`}>
                    {project.status}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <button 
                    className="text-indigo-600 hover:text-indigo-900 px-2 py-1 hover:bg-indigo-50 rounded"
                    onClick={(e) => handleEditProject(project, e)}
                  >
                    Modifier
                  </button>
                  <button 
                    className="text-red-600 hover:text-red-900 px-2 py-1 hover:bg-red-50 rounded"
                    onClick={(e) => handleDeleteProject(project.id, e)}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Modal des détails du projet */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={selectedProject?.title || 'Détails du projet'}
      >
        {selectedProject && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-500">Description</h4>
              <p className="mt-1 text-sm text-gray-900">{selectedProject.description}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Statut</h4>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                selectedProject.status === 'Terminé' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
              } mt-1`}>
                {selectedProject.status}
              </span>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Technologies</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedProject.technologies.map((tech, index) => (
                  <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Période</h4>
              <p className="mt-1 text-sm text-gray-900">{selectedProject.date}</p>
            </div>
            {selectedProject.url && (
              <div>
                <h4 className="text-sm font-medium text-gray-500">Lien</h4>
                <a 
                  href={selectedProject.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:text-indigo-800 text-sm break-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  {selectedProject.url}
                </a>
              </div>
            )}
            {selectedProject.image && (
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-2">Aperçu</h4>
                <img 
                  src={selectedProject.image} 
                  alt={`Aperçu de ${selectedProject.title}`} 
                  className="rounded-lg border border-gray-200 w-full"
                />
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Modal d'édition de projet */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingProject(null);
        }} 
        title="Modifier le projet"
      >
        {editingProject && (
          <form onSubmit={handleUpdateProject} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Titre</label>
              <input
                type="text"
                id="title"
                name="title"
                value={editingProject.title}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                id="description"
                name="description"
                value={editingProject.description}
                onChange={handleInputChange}
                rows={3}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
            </div>
            <div>
              <label htmlFor="technologies" className="block text-sm font-medium text-gray-700">
                Technologies (séparées par des virgules)
              </label>
              <input
                type="text"
                id="technologies"
                name="technologies"
                value={editingProject.technologies.join(', ')}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
            </div>
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Statut</label>
              <select
                id="status"
                name="status"
                value={editingProject.status}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              >
                <option value="En cours">En cours</option>
                <option value="Terminé">Terminé</option>
                <option value="En pause">En pause</option>
              </select>
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">Période</label>
              <input
                type="text"
                id="date"
                name="date"
                value={editingProject.date}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
            </div>
            <div>
              <label htmlFor="url" className="block text-sm font-medium text-gray-700">URL du projet</label>
              <input
                type="url"
                id="url"
                name="url"
                value={editingProject.url}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setEditingProject(null);
                }}
                className="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              >
                Enregistrer
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* Modal d'ajout de projet */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => {
          setIsAddModalOpen(false);
          setNewProject({
            title: '',
            description: '',
            status: 'En cours',
            technologies: [],
            date: '',
            url: '',
            image: ''
          });
        }} 
        title="Ajouter un nouveau projet"
      >
        <form onSubmit={handleAddProject} className="space-y-4">
          <div>
            <label htmlFor="new-title" className="block text-sm font-medium text-gray-700">Titre</label>
            <input
              type="text"
              id="new-title"
              name="title"
              value={newProject.title}
              onChange={(e) => handleInputChange(e, true)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            />
          </div>
          <div>
            <label htmlFor="new-description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              id="new-description"
              name="description"
              value={newProject.description}
              onChange={(e) => handleInputChange(e, true)}
              rows={3}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            />
          </div>
          <div>
            <label htmlFor="new-technologies" className="block text-sm font-medium text-gray-700">
              Technologies (séparées par des virgules)
            </label>
            <input
              type="text"
              id="new-technologies"
              name="technologies"
              value={newProject.technologies.join(', ')}
              onChange={(e) => handleInputChange(e, true)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            />
          </div>
          <div>
            <label htmlFor="new-status" className="block text-sm font-medium text-gray-700">Statut</label>
            <select
              id="new-status"
              name="status"
              value={newProject.status}
              onChange={(e) => handleInputChange(e, true)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
            >
              <option value="En cours">En cours</option>
              <option value="Terminé">Terminé</option>
              <option value="En pause">En pause</option>
            </select>
          </div>
          <div>
            <label htmlFor="new-date" className="block text-sm font-medium text-gray-700">Période</label>
            <input
              type="text"
              id="new-date"
              name="date"
              value={newProject.date}
              onChange={(e) => handleInputChange(e, true)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              placeholder="Ex: Janvier 2024 - Mars 2024"
              required
            />
          </div>
          <div>
            <label htmlFor="new-url" className="block text-sm font-medium text-gray-700">URL du projet</label>
            <input
              type="url"
              id="new-url"
              name="url"
              value={newProject.url}
              onChange={(e) => handleInputChange(e, true)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              placeholder="https://example.com"
            />
          </div>
          <div>
            <label htmlFor="new-image" className="block text-sm font-medium text-gray-700">
              URL de l'image (optionnel)
            </label>
            <input
              type="text"
              id="new-image"
              name="image"
              value={newProject.image}
              onChange={(e) => handleInputChange(e, true)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              placeholder="/chemin/vers/image.jpg"
            />
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsAddModalOpen(false);
                setNewProject({
                  title: '',
                  description: '',
                  status: 'En cours',
                  technologies: [],
                  date: '',
                  url: '',
                  image: ''
                });
              }}
              className="inline-flex justify-center rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Ajouter
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectsList;