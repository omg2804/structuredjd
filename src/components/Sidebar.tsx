import {
  FileText,
  CheckSquare,
  Package,
  Server,
  Share2,
  Calendar,
  Code,
  Heart,
  HelpCircle,
  Search
} from 'lucide-react';

interface SidebarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const navigationItems = [
  { id: 'overview', label: 'JD Overview', icon: FileText },
  { id: 'requirements', label: 'JD Requirements', icon: CheckSquare },
  { id: 'modules', label: 'Modules & Business Processes', icon: Package },
  { id: 'systems', label: 'Systems & Deployment', icon: Server },
  { id: 'integration', label: 'Integration Requirements', icon: Share2 },
  { id: 'project-phases', label: 'Project Phases Coverage', icon: Calendar },
  { id: 'wricef', label: 'WRICEF Expectations', icon: Code },
  { id: 'soft-skills', label: 'Soft Skills & Other', icon: Heart },
  { id: 'screening', label: 'Screening Questions', icon: HelpCircle },
  { id: 'keywords', label: 'Keywords & Boolean Strings', icon: Search }
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="w-80 bg-white border-r border-[#E5E7EB] flex-shrink-0 overflow-y-auto">
      <div className="p-6">
        <h1 className="text-lg font-semibold text-indigo-600 mb-4">Structured JD Report</h1>
        <div className="border-t border-[#E5E7EB] mb-4"></div>
        <nav className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors text-left ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-gray-900 hover:bg-indigo-50'
                }`}
              >
                <div className={`w-8 h-8 flex items-center justify-center rounded-md flex-shrink-0 ${
                  isActive
                    ? 'bg-white'
                    : 'bg-indigo-50'
                }`}>
                  <Icon className={`w-4 h-4 ${
                    isActive
                      ? 'text-indigo-600'
                      : 'text-gray-700'
                  }`} />
                </div>
                <span className="text-sm whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
