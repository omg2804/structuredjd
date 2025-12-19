import { Share2 } from 'lucide-react';
import SectionHeader from '../SectionHeader';
import Badge from '../Badge';

export default function IntegrationSection() {
  const integrations = [
    { system: 'SuccessFactors', type: 'Bi-directional', priority: 'Must-have' },
    { system: 'Third-party Payroll Systems', type: 'Outbound', priority: 'Nice-to-have' },
    { system: 'Benefits Vendors', type: 'Bi-directional', priority: 'Must-have' },
    { system: 'Time & Attendance Systems', type: 'Inbound', priority: 'Must-have' },
  ];

  return (
    <section id="integration" className="scroll-mt-8">
      <SectionHeader icon={Share2} title="Integration Requirements" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">System</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Integration Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Priority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {integrations.map((int, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{int.system}</td>
                <td className="px-6 py-4">
                  <Badge
                    text={int.type}
                    color="cyan"
                  />
                </td>
                <td className="px-6 py-4">
                  <Badge
                    text={int.priority}
                    color={int.priority === 'Must-have' ? 'blue' : 'gray'}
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
