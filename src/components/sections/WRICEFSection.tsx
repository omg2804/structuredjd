import { Code } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import Badge from '../Badge';

export default function WRICEFSection() {
  const wricef = [
    { type: 'Workflows', description: 'Custom workflow development for approvals', priority: 'Nice-to-have' },
    { type: 'Reports', description: 'Custom HCM reports and queries', priority: 'Must-have' },
    { type: 'Interfaces', description: 'Interface design and development oversight', priority: 'Must-have' },
    { type: 'Conversions', description: 'Legacy data conversion and migration', priority: 'Must-have' },
    { type: 'Enhancements', description: 'User exits and BADIs implementation', priority: 'Nice-to-have' },
    { type: 'Forms', description: 'Adobe Forms and SAPscript modifications', priority: 'Nice-to-have' },
  ];

  return (
    <section id="wricef" className="scroll-mt-8">
      <SectionHeader icon={Code} title="WRICEF Expectations" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Description</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Priority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {wricef.map((item, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{item.type}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{item.description}</td>
                <td className="px-6 py-4">
                  <Badge
                    text={item.priority}
                    color={item.priority === 'Must-have' ? 'blue' : 'gray'}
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
