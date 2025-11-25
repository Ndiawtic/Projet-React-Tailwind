import React, { useState, useEffect } from 'react';
import Modal from '../../components/ui/Modal';
import skillsApi from '../../api/SkillsApi';

const STORAGE_KEY = 'portfolio-skills';

const SkillsList = () => {
  const [skills, setSkills] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [newSkill, setNewSkill] = useState({
    name: '',
    level: 0,
    category: '',
    description: '',
    yearsOfExperience: 0,
    imageUrl: ''  // Nouveau champ pour l'URL de l'image
  });
  const [isAdmin] = useState(true); // À remplacer par votre logique d'authentification

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const serverSkills = await skillsApi.getSkills();
        
        if (serverSkills.length > 0) {
          setSkills(serverSkills);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(serverSkills));
        } else {
          const localSkills = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
          if (localSkills.length > 0) {
            setSkills(localSkills);
            await Promise.all(localSkills.map(skill => skillsApi.saveSkill(skill)));
          }
        }
      } catch (err) {
        console.error('Error loading skills:', err);
        setError('Impossible de charger les compétences. Utilisation du stockage local.');
        const localSkills = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        setSkills(localSkills);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const saveSkills = async (updatedSkills) => {
    try {
      setSkills(updatedSkills);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSkills));
      await Promise.all(updatedSkills.map(skill => skillsApi.saveSkill(skill)));
    } catch (err) {
      console.error('Error saving skills:', err);
      throw err;
    }
  };

  const openSkillDetails = (skill, e) => {
    if (e && (e.target.tagName === 'BUTTON' || e.target.closest('button'))) {
      return;
    }
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSkill(null);
  };

  const handleNewSkillChange = (e) => {
    const { name, value } = e.target;
    setNewSkill({
      ...newSkill,
      [name]: name === 'level' || name === 'yearsOfExperience' ? parseInt(value, 10) : value
    });
  };

  const handleAddSkill = async (e) => {
    e.preventDefault();
    try {
      const newId = Math.max(...skills.map(s => s.id), 0) + 1;
      const skillToAdd = { 
        ...newSkill, 
        id: newId,
        // Si aucune image n'est fournie, utiliser une image par défaut
        imageUrl: newSkill.imageUrl || `/images/skills/skill-${newId}.jpg`
      };
      const updatedSkills = [...skills, skillToAdd];
      await saveSkills(updatedSkills);
      setIsAddModalOpen(false);
      setNewSkill({
        name: '',
        level: 0,
        category: '',
        description: '',
        yearsOfExperience: 0,
        imageUrl: ''
      });
    } catch (err) {
      console.error('Error adding skill:', err);
    }
  };

  const openEditModal = (skill, e) => {
    e.stopPropagation();
    setEditingSkill({...skill});
    setIsEditModalOpen(true);
  };

  const handleEditSkillChange = (e) => {
    const { name, value } = e.target;
    setEditingSkill({
      ...editingSkill,
      [name]: name === 'level' || name === 'yearsOfExperience' ? parseInt(value, 10) : value
    });
  };

  const handleUpdateSkill = async (e) => {
    e.preventDefault();
    try {
      const updatedSkills = skills.map(skill => 
        skill.id === editingSkill.id ? editingSkill : skill
      );
      await saveSkills(updatedSkills);
      setIsEditModalOpen(false);
    } catch (err) {
      console.error('Error updating skill:', err);
    }
  };

  const handleDeleteSkill = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette compétence ?')) {
      try {
        const updatedSkills = skills.filter(skill => skill.id !== id);
        await saveSkills(updatedSkills);
        await skillsApi.deleteSkill(id);
      } catch (err) {
        console.error('Error deleting skill:', err);
      }
    }
  };

  // Fonction pour obtenir une image par défaut si aucune image n'est spécifiée
  const getSkillImage = (skill) => {
    if (skill.imageUrl) return skill.imageUrl;
    // Retourner une image par défaut ou une image basée sur l'ID
    return `/images/skills/skill-${skill.id % 5 + 1}.jpg`; // 5 images par défaut
  };

  if (isLoading) {
    return <div className="p-4">Chargement des compétences...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Mes Compétences</h2>
        {isAdmin && (
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Ajouter une compétence
          </button>
        )}
      </div>
      
      {/* Grille des compétences */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {skills.map((skill) => (
          <div 
            key={skill.id} 
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            onClick={(e) => openSkillDetails(skill, e)}
          >
            <div className="h-40 bg-gray-200 overflow-hidden">
              <img 
                src={getSkillImage(skill)} 
                alt={skill.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = '/images/skills/default.jpg';
                }}
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{skill.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{skill.category}</span>
                {isAdmin && (
                  <div className="flex space-x-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        openEditModal(skill, e);
                      }}
                      className="text-indigo-600 hover:text-indigo-800"
                      title="Modifier"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                      </svg>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteSkill(skill.id, e);
                      }}
                      className="text-red-600 hover:text-red-800"
                      title="Supprimer"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal des détails de la compétence */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={selectedSkill?.name || 'Détails de la compétence'}
      >
        {selectedSkill && (
          <div className="space-y-4">
            <div className="h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
              <img 
                src={getSkillImage(selectedSkill)} 
                alt={selectedSkill.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = '/images/skills/default.jpg';
                }}
              />
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Catégorie</h4>
              <p className="mt-1 text-sm text-gray-900">{selectedSkill.category}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Niveau</h4>
              <div className="mt-1 w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-indigo-600 h-2.5 rounded-full" 
                  style={{ width: `${selectedSkill.level}%` }}
                ></div>
              </div>
              <p className="mt-1 text-sm text-gray-500">{selectedSkill.level}% de maîtrise</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Années d'expérience</h4>
              <p className="mt-1 text-sm text-gray-900">{selectedSkill.yearsOfExperience} an(s)</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Description</h4>
              <p className="mt-1 text-sm text-gray-900">{selectedSkill.description}</p>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal d'ajout de compétence */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => {
          setIsAddModalOpen(false);
          setNewSkill({
            name: '',
            level: 0,
            category: '',
            description: '',
            yearsOfExperience: 0,
            imageUrl: ''
          });
        }} 
        title="Ajouter une nouvelle compétence"
      >
        <form onSubmit={handleAddSkill} className="space-y-4">
          <div>
            <label htmlFor="skill-name" className="block text-sm font-medium text-gray-700">Nom de la compétence</label>
            <input
              type="text"
              id="skill-name"
              name="name"
              value={newSkill.name}
              onChange={handleNewSkillChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            />
          </div>
          <div>
            <label htmlFor="skill-category" className="block text-sm font-medium text-gray-700">Catégorie</label>
            <input
              type="text"
              id="skill-category"
              name="category"
              value={newSkill.category}
              onChange={handleNewSkillChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            />
          </div>
          <div>
            <label htmlFor="skill-image" className="block text-sm font-medium text-gray-700">URL de l'image</label>
            <input
              type="text"
              id="skill-image"
              name="imageUrl"
              value={newSkill.imageUrl}
              onChange={handleNewSkillChange}
              placeholder="Ex: /images/skills/react.jpg"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
            />
            <p className="mt-1 text-xs text-gray-500">Laissez vide pour utiliser une image par défaut</p>
          </div>
          <div>
            <label htmlFor="skill-level" className="block text-sm font-medium text-gray-700">Niveau (0-100%)</label>
            <input
              type="number"
              id="skill-level"
              name="level"
              min="0"
              max="100"
              value={newSkill.level}
              onChange={handleNewSkillChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            />
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
              <div 
                className="bg-indigo-600 h-2.5 rounded-full" 
                style={{ width: `${newSkill.level}%` }}
              ></div>
            </div>
          </div>
          <div>
            <label htmlFor="skill-years" className="block text-sm font-medium text-gray-700">Années d'expérience</label>
            <input
              type="number"
              id="skill-years"
              name="yearsOfExperience"
              min="0"
              step="0.5"
              value={newSkill.yearsOfExperience}
              onChange={handleNewSkillChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            />
          </div>
          <div>
            <label htmlFor="skill-description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              id="skill-description"
              name="description"
              value={newSkill.description}
              onChange={handleNewSkillChange}
              rows={3}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              required
            ></textarea>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={() => {
                setIsAddModalOpen(false);
                setNewSkill({
                  name: '',
                  level: 0,
                  category: '',
                  description: '',
                  yearsOfExperience: 0,
                  imageUrl: ''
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

      {/* Modal de modification de compétence */}
      <Modal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        title="Modifier la compétence"
      >
        {editingSkill && (
          <form onSubmit={handleUpdateSkill} className="space-y-4">
            <div>
              <label htmlFor="edit-skill-name" className="block text-sm font-medium text-gray-700">Nom de la compétence</label>
              <input
                type="text"
                id="edit-skill-name"
                name="name"
                value={editingSkill.name}
                onChange={handleEditSkillChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
            </div>
            <div>
              <label htmlFor="edit-skill-category" className="block text-sm font-medium text-gray-700">Catégorie</label>
              <input
                type="text"
                id="edit-skill-category"
                name="category"
                value={editingSkill.category}
                onChange={handleEditSkillChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
            </div>
            <div>
              <label htmlFor="edit-skill-image" className="block text-sm font-medium text-gray-700">URL de l'image</label>
              <input
                type="text"
                id="edit-skill-image"
                name="imageUrl"
                value={editingSkill.imageUrl || ''}
                onChange={handleEditSkillChange}
                placeholder="Ex: /images/skills/react.jpg"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
              />
              <p className="mt-1 text-xs text-gray-500">Laissez vide pour utiliser une image par défaut</p>
              {editingSkill.imageUrl && (
                <div className="mt-2">
                  <p className="text-xs text-gray-500 mb-1">Aperçu :</p>
                  <img 
                    src={editingSkill.imageUrl} 
                    alt="Aperçu" 
                    className="h-20 w-20 object-cover rounded"
                    onError={(e) => {
                      e.target.onerror = null; 
                      e.target.src = '/images/skills/default.jpg';
                    }}
                  />
                </div>
              )}
            </div>
            <div>
              <label htmlFor="edit-skill-level" className="block text-sm font-medium text-gray-700">Niveau (0-100%)</label>
              <input
                type="number"
                id="edit-skill-level"
                name="level"
                min="0"
                max="100"
                value={editingSkill.level}
                onChange={handleEditSkillChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
              <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                <div 
                  className="bg-indigo-600 h-2.5 rounded-full" 
                  style={{ width: `${editingSkill.level}%` }}
                ></div>
              </div>
            </div>
            <div>
              <label htmlFor="edit-skill-years" className="block text-sm font-medium text-gray-700">Années d'expérience</label>
              <input
                type="number"
                id="edit-skill-years"
                name="yearsOfExperience"
                min="0"
                step="0.5"
                value={editingSkill.yearsOfExperience}
                onChange={handleEditSkillChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              />
            </div>
            <div>
              <label htmlFor="edit-skill-description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea
                id="edit-skill-description"
                name="description"
                value={editingSkill.description}
                onChange={handleEditSkillChange}
                rows={3}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                required
              ></textarea>
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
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
    </div>
  );
};

export default SkillsList;