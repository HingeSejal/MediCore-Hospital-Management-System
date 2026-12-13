import api from './apiClient';
import { doctorsList as fallbackDoctors } from '../data/mockData';

export const doctorService = {
  async getAllDoctors() {
    try {
      const data = await api.get('/public/doctors');
      if (Array.isArray(data) && data.length > 0) {
        // Map backend doctor entity to UI doctor representation
        return data.map((doc, idx) => ({
          id: `doc-${doc.id}`,
          backendId: doc.id,
          name: doc.name,
          specialty: doc.specialization,
          email: doc.email,
          avatar: fallbackDoctors[idx % fallbackDoctors.length]?.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=256&q=80',
          status: 'Available',
          rating: 4.8 + (idx % 3) * 0.1,
          patientsCount: 100 + idx * 15,
        }));
      }
      return fallbackDoctors;
    } catch (err) {
      console.warn('Backend not reachable on /public/doctors, using local dataset fallback:', err.message);
      return fallbackDoctors;
    }
  },
};
