import { Calendar } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function ProjectPhasesSection() {
  const phases = [
    { phase: 'Blueprint', involvement: 'Lead workshops, gather requirements', experience: 'Must have led 3+ blueprint phases' },
    { phase: 'Realization', involvement: 'Configuration, development oversight', experience: 'Hands-on configuration experience' },
    { phase: 'Testing', involvement: 'Unit testing, integration testing support', experience: 'Test script creation and execution' },
    { phase: 'Go-Live Support', involvement: 'Cutover planning, hypercare support', experience: 'Must have supported 3+ go-lives' },
  ];

  return (
    <section id="project-phases" className="scroll-mt-8">
      <SectionHeader icon={Calendar} title="Project Phases Coverage" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Phase</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Involvement</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Experience Required</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {phases.map((phase, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{phase.phase}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{phase.involvement}</td>
                <td className="px-6 py-4 text-sm text-gray-600 italic">{phase.experience}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
