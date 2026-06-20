/*import { Heart } from 'lucide-react';*/

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Built  using React + Tailwind CSS
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            ToolKit - Your Developer Utilities
          </p>
        </div>
      </div>
    </footer>
  );
}
