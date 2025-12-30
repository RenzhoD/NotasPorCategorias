import { X } from 'lucide-react';
import type { Category } from '../../types';

interface CategoryBadgeProps {
  category: Category;
  onRemove?: () => void;
  showRemove?: boolean;
}

export const CategoryBadge = ({ category, onRemove, showRemove = false }: CategoryBadgeProps) => {
  return (
    <span
      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white"
      style={{ backgroundColor: category.color }}
    >
      {category.name}
      {showRemove && onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-2 hover:bg-white/20 rounded-full p-0.5 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </span>
  );
};