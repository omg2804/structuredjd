import { Code } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function WRICEFSection() {
  const wricef = [
    { type: 'Reports', examples: 'FO Settlement, Carrier Performance', depthExpected: 'Advanced' },
    { type: 'Interfaces', examples: 'TM-EWM IDoc, Carrier REST', depthExpected: 'Advanced' },
    { type: 'Forms', examples: 'FO PDF, Invoice', depthExpected: 'Intermediate' },
    { type: 'Enhancements', examples: 'BAdI for tendering, BRF+ rules', depthExpected: 'Intermediate' },
  ];

  const getBadgeStyle = (depth: string) => {
    if (depth === 'Advanced') {
      return 'bg-[#4193B6]';
    } else if (depth === 'Intermediate') {
      return 'bg-[#009688]';
    }
    return 'bg-gray-200';
  };

  return (
    <section id="wricef" className="scroll-mt-8">
      <SectionHeader icon={Code} title="WRICEF Expectations" />
      <div className="overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#1e3a8a] text-white">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold">Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Examples</th>
              <th className="px-6 py-3 text-left text-sm font-semibold">Depth Expected</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {wricef.map((item, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm text-gray-900 font-medium">{item.type}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{item.examples}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center">
                    <span 
                      className={`inline-flex items-center justify-center w-[118px] h-8 rounded-[4px] text-sm font-semibold text-white ${getBadgeStyle(item.depthExpected)}`}
                      style={{ paddingTop: '4px', paddingBottom: '4px' }}
                    >
                      {item.depthExpected}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
