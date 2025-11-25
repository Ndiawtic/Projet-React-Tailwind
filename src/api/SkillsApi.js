import axios from 'axios';

const API_URL = 'http://localhost:3001/skills';

const skillsApi = {
  getSkills: async () => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      console.error('Error fetching skills:', error);
      return [];
    }
  },

  saveSkill: async (skill) => {
    if (skill.id) {
      return await axios.put(`${API_URL}/${skill.id}`, skill);
    } else {
      return await axios.post(API_URL, skill);
    }
  },

  deleteSkill: async (id) => {
    return await axios.delete(`${API_URL}/${id}`);
  }
};

export default skillsApi;