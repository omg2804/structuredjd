import { CheckSquare } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function JDRequirements() {
  const requirements = [
    { area: 'Experience', requirement: 'SAP TM Func. - 8+ yrs', criticality: 'Must-Have', notes: 'E2E program leadership (1+)' },
    { area: 'Implementation', requirement: 'Multiple E2E projects', criticality: 'Must-Have', notes: 'Fit-to-Standard / SAP Activate' },
    { area: 'System', requirement: 'S/4HANA (Cloud preferred)', criticality: 'Must-Have', notes: 'ECC exposure acceptable' },
    { area: 'Processes', requirement: 'FO/FU, Charge Mgmt, Carrier Selection', criticality: 'Must-Have', notes: 'Optimizer/tendering knowledge' },
    { area: 'Integrations', requirement: 'TM with SD, MM, EWM', criticality: 'Must-Have', notes: 'IDoc/qRFC; CPI nice-to-have' },
    { area: 'WRICEF', requirement: 'Reports & Interfaces; Forms as plus', criticality: 'Nice-to-Have', notes: 'BRF+ or BOPF preferred' },
    { area: 'Soft Skills', requirement: 'Workshops, UAT, stakeholder mgmt', criticality: 'Must-Have', notes: 'Excellent documentation' },
    { area: 'Certifications', requirement: 'SAP TM Associate; Scrum', criticality: 'Nice-to-Have', notes: 'Not mandatory' },
  ];

  return (
    <section id="requirements" className="scroll-mt-8">
      <SectionHeader icon={CheckSquare} title="JD Requirements" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Area</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Requirement</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Criticality</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {requirements.map((req, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-semibold">{req.area}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{req.requirement}</td>
                <td className="px-6 py-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    req.criticality === 'Must-Have'
                      ? 'bg-blue-600 text-white'
                      : 'bg-cyan-500 text-white'
                  }`}>
                    {req.criticality}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{req.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
