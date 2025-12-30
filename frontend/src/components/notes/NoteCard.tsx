import { useState } from 'react';
import { Trash2, Archive, ArchiveRestore, Edit2, Save, X } from 'lucide-react';
import type { Note, Category } from '../../types';
import { CategoryBadge } from '../categories/CategoryBadge';

interface NoteCardProps {
  note: Note;
  categories: Category[];
  onDelete: (id: string) => void;
  onArchive: (id: string) => void;
  onUnarchive: (id: string) => void;
  onUpdate: (id: string, data: { title: string; content: string; categoryIds: string[] }) => void;
}

export const NoteCard = ({
  note,
  categories,
  onDelete,
  onArchive,
  onUnarchive,
  onUpdate,
}: NoteCardProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    note.categories.map((c) => c.id)
  );

  const handleSave = () => {
    onUpdate(note.id, {
      title: editTitle,
      content: editContent,
      categoryIds: selectedCategories,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(note.title);
    setEditContent(note.content);
    setSelectedCategories(note.categories.map((c) => c.id));
    setIsEditing(false);
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6">
      {isEditing ? (
        <div className="space-y-4">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full text-xl font-semibold border-b-2 border-blue-600 focus:outline-none"
            placeholder="Título"
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full min-h-[100px] border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            placeholder="Contenido de la nota..."
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categorías:
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedCategories.includes(category.id)
                      ? 'text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  style={{
                    backgroundColor: selectedCategories.includes(category.id)
                      ? category.color
                      : undefined,
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Guardar</span>
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors flex items-center justify-center space-x-2"
            >
              <X className="w-4 h-4" />
              <span>Cancelar</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{note.title}</h3>
            <p className="text-gray-600 note-content">{note.content}</p>
          </div>

          {note.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {note.categories.map((category) => (
                <CategoryBadge key={category.id} category={category} />
              ))}
            </div>
          )}

          <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
            <span>
              {new Date(note.updatedAt).toLocaleDateString('es-ES', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <Edit2 className="w-4 h-4" />
              <span>Editar</span>
            </button>
            {note.archived ? (
              <button
                onClick={() => onUnarchive(note.id)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                title="Desarchivar"
              >
                <ArchiveRestore className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onArchive(note.id)}
                className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
                title="Archivar"
              >
                <Archive className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => onDelete(note.id)}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              title="Eliminar"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};