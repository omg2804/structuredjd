import { HelpCircle } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function ScreeningSection() {
  const questions = [
    'How many full lifecycle SAP HCM implementations have you led or been a key member of?',
    'Describe your experience with SAP HCM Payroll configuration for US payroll.',
    'Have you worked on SuccessFactors integration projects? If yes, please describe your role.',
    'What is your experience level with ABAP development and debugging?',
    'Can you describe a complex HCM issue you resolved and the approach you took?',
    'Are you comfortable with both on-premise and cloud-based SAP deployments?',
  ];

  return (
    <section id="screening" className="scroll-mt-8">
      <SectionHeader icon={HelpCircle} title="Screening Questions" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <ol className="space-y-4">
          {questions.map((question, index) => (
            <li key={index} className="flex gap-3">
              <span className="font-semibold text-gray-900 flex-shrink-0">{index + 1}.</span>
              <span className="text-sm text-gray-700">{question}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
