import { ArrowLeft } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center px-6">
      <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back</span>
      </button>
    </header>
  );
}
