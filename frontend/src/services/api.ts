import axios from 'axios';
import type { Note, CreateNoteDto, UpdateNoteDto, Category, CreateCategoryDto } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Notes API
export const notesApi = {
  getAll: async (archived?: boolean, categoryId?: string): Promise<Note[]> => {
    const params = new URLSearchParams();
    if (archived !== undefined) params.append('archived', String(archived));
    if (categoryId) params.append('categoryId', categoryId);
    
    const response = await api.get<Note[]>(`/notes?${params.toString()}`);
    return response.data;
  },

  getOne: async (id: string): Promise<Note> => {
    const response = await api.get<Note>(`/notes/${id}`);
    return response.data;
  },

  create: async (data: CreateNoteDto): Promise<Note> => {
    const response = await api.post<Note>('/notes', data);
    return response.data;
  },

  update: async (id: string, data: UpdateNoteDto): Promise<Note> => {
    const response = await api.patch<Note>(`/notes/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/notes/${id}`);
  },

  archive: async (id: string): Promise<Note> => {
    const response = await api.patch<Note>(`/notes/${id}/archive`);
    return response.data;
  },

  unarchive: async (id: string): Promise<Note> => {
    const response = await api.patch<Note>(`/notes/${id}/unarchive`);
    return response.data;
  },
};

// Categories API
export const categoriesApi = {
  getAll: async (): Promise<Category[]> => {
    const response = await api.get<Category[]>('/categories');
    return response.data;
  },

  create: async (data: CreateCategoryDto): Promise<Category> => {
    const response = await api.post<Category>('/categories', data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/categories/${id}`);
  },
};