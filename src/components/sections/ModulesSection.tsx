import { Package } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import Badge from '../Badge';

export default function ModulesSection() {
  const modules = [
    { module: 'Personnel Administration (PA)', experience: 'Expert', priority: 'Must-have' },
    { module: 'Organizational Management (OM)', experience: 'Advanced', priority: 'Must-have' },
    { module: 'Time Management (PT)', experience: 'Expert', priority: 'Must-have' },
    { module: 'Payroll (PY)', experience: 'Expert', priority: 'Must-have' },
    { module: 'Benefits Administration', experience: 'Intermediate', priority: 'Nice-to-have' },
    { module: 'Travel Management', experience: 'Basic', priority: 'Nice-to-have' },
  ];

  return (
    <section id="modules" className="scroll-mt-8">
      <SectionHeader icon={Package} title="Modules & Business Processes" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Module</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Experience Level</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Priority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {modules.map((mod, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{mod.module}</td>
                <td className="px-6 py-4">
                  <Badge
                    text={mod.experience}
                    color={mod.experience === 'Expert' ? 'blue' : mod.experience === 'Advanced' ? 'cyan' : 'gray'}
                  />
                </td>
                <td className="px-6 py-4">
                  <Badge
                    text={mod.priority}
                    color={mod.priority === 'Must-have' ? 'blue' : 'gray'}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
