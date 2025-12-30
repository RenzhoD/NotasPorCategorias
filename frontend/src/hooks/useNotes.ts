import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { notesApi } from '../services/api';
import type { CreateNoteDto, UpdateNoteDto } from '../types';

export const useNotes = (archived?: boolean, categoryId?: string) => {
  const queryClient = useQueryClient();

  const { data: notes = [], isLoading, error } = useQuery({
    queryKey: ['notes', archived, categoryId],
    queryFn: () => notesApi.getAll(archived, categoryId),
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateNoteDto) => notesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateNoteDto }) =>
      notesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => notesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const archiveMutation = useMutation({
    mutationFn: (id: string) => notesApi.archive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const unarchiveMutation = useMutation({
    mutationFn: (id: string) => notesApi.unarchive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  return {
    notes,
    isLoading,
    error,
    createNote: createMutation.mutate,
    updateNote: (id: string, data: UpdateNoteDto) =>
      updateMutation.mutate({ id, data }),
    deleteNote: deleteMutation.mutate,
    archiveNote: archiveMutation.mutate,
    unarchiveNote: unarchiveMutation.mutate,
  };
};