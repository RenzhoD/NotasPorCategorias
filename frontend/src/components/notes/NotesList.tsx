import type { Note, Category } from '../../types';
import { NoteCard } from './NoteCard';
import { FileText } from 'lucide-react';

interface NotesListProps {
  notes: Note[];
  categories: Category[];
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
  onUnarchive: (id: string) => void;
  onUpdate: (id: string, data: { title: string; content: string; categoryIds: string[] }) => void;
}

export const NotesList = ({
  notes,
  categories,
  onDelete,
  onArchive,
  onUnarchive,
  onUpdate,
}: NotesListProps) => {
  if (notes.length === 0) {
    return (
      <div className="text-center py-16">
        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No hay notas</h3>
        <p className="text-gray-500">Crea tu primera nota para comenzar</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          categories={categories}
          onDelete={onDelete}
          onArchive={onArchive}
          onUnarchive={onUnarchive}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};