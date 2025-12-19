import { Search } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function KeywordsSection() {
  const keywords = [
    'SAP HCM',
    'Personnel Administration',
    'Organizational Management',
    'Payroll',
    'Time Management',
    'SuccessFactors',
    'ECC 6.0',
    'S/4HANA',
    'ABAP',
    'Integration',
    'Implementation',
    'Configuration',
    'Functional Consultant',
    'Benefits',
    'ESS/MSS',
    'WRICEF'
  ];

  const booleanString = '("SAP HCM" OR "SAP Human Capital Management") AND (Payroll OR "Personnel Administration" OR "Time Management") AND (Implementation OR Configuration) AND (SuccessFactors OR "Employee Central") AND ("Full Lifecycle" OR "End-to-End")';

  return (
    <section id="keywords" className="scroll-mt-8">
      <SectionHeader icon={Search} title="Keywords & Boolean Strings" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, index) => (
              <span
                key={index}
                className="inline-block px-3 py-1.5 bg-blue-50 text-blue-700 rounded-md text-sm font-medium"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Boolean Search String</h3>
          <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
            <code className="text-sm text-gray-800 break-words whitespace-pre-wrap">
              {booleanString}
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}
