import { HelpCircle, Download } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function ScreeningSection() {
  const allQuestions = [
    'Walk us through an end-to-end TM implementation you led on S/4HANA. What were the toughest fit-gaps?',
    'How did you design tendering & carrier selection (BRF+, strategies)?',
    'Show a WRICEF you owned that impacted FO execution or settlement.',
    'How many full lifecycle SAP HCM implementations have you led or been a key member of?',
    'Describe your experience with SAP HCM Payroll configuration for US payroll.',
    'Have you worked on SuccessFactors integration projects? If yes, please describe your role.',
  ];

  const previewQuestions = allQuestions.slice(0, 3);

  const handleDownload = () => {
    // Placeholder for PDF download
    console.log('Downloading full screening questions PDF...');
    // In production, this would trigger an actual PDF download
  };

  return (
    <section id="screening" className="scroll-mt-8">
      <SectionHeader icon={HelpCircle} title="Screening Questions" />
      <div className="space-y-4">
        <div className="bg-gray-50 rounded-lg p-5 shadow-sm border border-gray-200">
          <ol className="space-y-0 divide-y divide-gray-200">
            {previewQuestions.map((question, index) => (
              <li key={index} className="py-4 flex gap-3">
                <span className="text-gray-900 flex-shrink-0">{index + 1}.</span>
                <span className="text-sm text-gray-700">{question}</span>
              </li>
            ))}
          </ol>
        </div>
        
        <div>
          <button
            onClick={handleDownload}
            className="px-6 py-2.5 rounded-full border-2 border-blue-600 text-blue-600 font-medium text-sm hover:bg-blue-50 transition-colors flex items-center justify-center gap-2"
          >
            <span>Full Screening Questions Pack – Download PDF</span>
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
