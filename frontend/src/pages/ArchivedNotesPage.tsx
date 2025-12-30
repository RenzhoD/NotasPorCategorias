import { useState } from 'react';
import { NotesList } from '../components/notes/NotesList';
import { CategoryFilter } from '../components/categories/CategoryFilter';
import { useNotes } from '../hooks/useNotes';
import { useCategories } from '../hooks/useCategories';

export const ArchivedNotesPage = () => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const { categories } = useCategories();
  const { notes, updateNote, deleteNote, unarchiveNote } = useNotes(
    true,
    selectedCategoryId || undefined
  );

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Notas Archivadas</h2>

      {categories.length > 0 && (
        <CategoryFilter
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
        />
      )}

      <NotesList
        notes={notes}
        categories={categories}
        onDelete={deleteNote}
        onArchive={() => {}}
        onUnarchive={unarchiveNote}
        onUpdate={updateNote}
      />
    </div>
  );
};