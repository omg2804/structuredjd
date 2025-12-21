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

  const getBadgeStyle = (criticality: string) => {
    if (criticality === 'Must-Have') {
      return 'bg-[#3252D1]';
    } else if (criticality === 'Nice-to-Have') {
      return 'bg-[#4193B6]';
    }
    return 'bg-gray-200';
  };

  return (
    <section id="requirements" className="scroll-mt-8">
      <SectionHeader icon={CheckSquare} title="JD Requirements" />
      <div className="overflow-hidden">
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
                  <div className="flex items-center justify-center">
                    <span 
                      className={`inline-flex items-center justify-center w-[118px] h-8 rounded-[4px] text-sm font-semibold text-white ${getBadgeStyle(req.criticality)}`}
                      style={{ paddingTop: '4px', paddingBottom: '4px' }}
                    >
                      {req.criticality}
                    </span>
                  </div>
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
