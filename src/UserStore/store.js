import { create } from 'zustand';
import axios from 'axios';

const API_URL = 'http://localhost:3000/users';

export const useUserStore = create((set) => ({
  users: [],
  loading: false,
  error: null,

  // Fetch all users
  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const response = await axios.get(API_URL);
      set({ users: response.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  // Add a new user
  addUser: async (userData) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.post(API_URL, userData);
      set((state) => ({
        users: [...state.users, response.data],
        loading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  // Update a user
  updateUser: async (id, userData) => {
    set({ loading: true, error: null });
    try {
      const response = await axios.put(`${API_URL}/${id}`, userData);
      set((state) => ({
        users: state.users.map((user) =>
          user.id === id ? response.data : user
        ),
        loading: false,
      }));
      return response.data;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  // Delete a user
  deleteUser: async (id) => {
    set({ loading: true, error: null });
    try {
      await axios.delete(`${API_URL}/${id}`);
      set((state) => ({
        users: state.users.filter((user) => user.id !== id),
        loading: false,
      }));
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  // Get a single user by ID
  getUserById: (id) => {
    return useUserStore.getState().users.find((user) => user.id === id);
  },
}));
