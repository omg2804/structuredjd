import { Server } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function SystemsSection() {
  const systems = [
    { category: 'SAP System', details: 'ECC 6.0 / S/4HANA experience', notes: 'Must have hands-on experience' },
    { category: 'Database', details: 'HANA, Oracle', notes: 'Understanding of database architecture' },
    { category: 'Integration Tools', details: 'SAP PI/PO, Dell Boomi', notes: 'Integration experience preferred' },
    { category: 'Deployment', details: 'On-premise and Cloud deployments', notes: 'Hybrid experience is a plus' },
  ];

  return (
    <section id="systems" className="scroll-mt-8">
      <SectionHeader icon={Server} title="Systems & Deployment" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Category</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Details</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {systems.map((sys, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{sys.category}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{sys.details}</td>
                <td className="px-6 py-4 text-sm text-gray-600 italic">{sys.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
