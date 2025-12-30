import { useState } from 'react';
import { NoteForm } from '../components/notes/NoteForm';
import { NotesList } from '../components/notes/NotesList';
import { CategoryFilter } from '../components/categories/CategoryFilter';
import { CategoryManager } from '../components/categories/CategoryManager';
import { useNotes } from '../hooks/useNotes';
import { useCategories } from '../hooks/useCategories';

export const ActiveNotesPage = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const { categories, createCategory, deleteCategory } = useCategories();
  const { notes, createNote, updateNote, deleteNote, archiveNote } = useNotes(
    false,
    selectedCategoryId || undefined
  );

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Notas Activas</h2>
      
      <CategoryManager
        categories={categories}
        onCreateCategory={createCategory}
        onDeleteCategory={deleteCategory}
      />

      {categories.length > 0 && (
        <CategoryFilter
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
        />
      )}

      <NoteForm categories={categories} onSubmit={createNote} />

      <NotesList
        notes={notes}
        categories={categories}
        onDelete={deleteNote}
        onArchive={archiveNote}
        onUnarchive={() => {}}
        onUpdate={updateNote}
      />
    </div>
  );
};