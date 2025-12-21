import { Package } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function ModulesSection() {
  const modules = [
    { module: 'TM - Planning', depthExpected: 'Expert', deliverables: 'BRF+ rules, tendering strategy docs', area: 'Carrier selection, Tendering' },
    { module: 'TM - Execution', depthExpected: 'Expert', deliverables: 'Config specs, test scripts', area: 'FO/FU Mgmt' },
    { module: 'TM - Settlement', depthExpected: 'Advanced', deliverables: 'Charge types, rate tables', area: 'Charge Mgmt' },
    { module: 'SD/MM', depthExpected: 'Advanced', deliverables: 'Integration design', area: 'Order → Delivery coupling' },
    { module: 'EWM', depthExpected: 'Advanced', deliverables: 'TM-EWM interface map', area: 'Outbound / Yard touchpoints' },
  ];

  const getDepthBadgeStyle = (depth: string) => {
    if (depth === 'Expert') {
      return 'bg-[#3252D1]';
    } else if (depth === 'Advanced') {
      return 'bg-[#4193B6]';
    }
    return 'bg-gray-200';
  };

  return (
    <section id="modules" className="scroll-mt-8">
      <SectionHeader icon={Package} title="Modules & Business Processes (Target)" />
      <div className="overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Module</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Depth Expected</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Deliverables</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Area</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {modules.map((mod, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{mod.module}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <span 
                      className={`inline-flex items-center justify-center w-[118px] h-8 rounded-[4px] text-sm font-semibold text-white ${getDepthBadgeStyle(mod.depthExpected)}`}
                      style={{ paddingTop: '4px', paddingBottom: '4px', paddingLeft: '16px', paddingRight: '16px' }}
                    >
                      {mod.depthExpected}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{mod.deliverables}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{mod.area}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
