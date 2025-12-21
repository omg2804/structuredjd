import { Search } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function KeywordsSection() {
  const keywords = [
    'SAP TM',
    'Freight Order (FO)',
    'Freight Unit (FU)',
    'Charge Management',
    'Carrier Selection',
    'Tendering',
    'BRF+'
  ];

  const booleanString = '("SAP TM" OR "Transportation Management") AND (FO OR "Freight Order" OR FU) AND ("Charge Management" OR "Carrier Selection" OR Tendering) AND (EWM OR SD OR MM) AND (S/4 OR "S4 HANA")';

  return (
    <section id="keywords" className="scroll-mt-8">
      <SectionHeader icon={Search} title="Keywords & Boolean Strings" />
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {keywords.map((keyword, index) => (
            <span
              key={index}
              className="inline-flex items-center h-8 px-4 py-1 rounded-full text-sm font-medium"
              style={{
                backgroundColor: '#EEE3FF',
                color: '#1F2937',
                paddingTop: '4px',
                paddingBottom: '4px',
                paddingLeft: '16px',
                paddingRight: '16px'
              }}
            >
              {keyword}
            </span>
          ))}
        </div>

        <div className="bg-[#F4F6FC] p-5 rounded-lg">
          <span className="text-sm font-semibold text-gray-900">Boolean sample: </span>
          <span className="text-sm text-gray-700 break-words">{booleanString}</span>
        </div>
      </div>
    </section>
  );
}
