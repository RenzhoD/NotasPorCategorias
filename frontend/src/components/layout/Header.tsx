import { Link, useLocation } from 'react-router-dom';
import { StickyNote, Archive } from 'lucide-react';

export const Header = () => {
  const location = useLocation();

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <StickyNote className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Notes App</h1>
          </div>

          <nav className="flex space-x-4">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                location.pathname === '/'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <StickyNote className="w-5 h-5" />
              <span>Notas Activas</span>
            </Link>
            <Link
              to="/archived"
              className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
                location.pathname === '/archived'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Archive className="w-5 h-5" />
              <span>Archivadas</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};