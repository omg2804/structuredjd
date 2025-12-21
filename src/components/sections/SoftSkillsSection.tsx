import { Heart } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function SoftSkillsSection() {
  const cards = [
    {
      title: 'Stakeholder Management',
      items: ['Lead workshops, demos, UAT sign-offs']
    },
    {
      title: 'Documentation',
      items: ['Config specs, test scripts, SOPs']
    },
    {
      title: 'Communication',
      items: ['Client-facing, cross-functional teams']
    },
    {
      title: 'Certifications',
      items: ['SAP TM Associate (preferred), Scrum']
    }
  ];

  return (
    <section id="soft-skills" className="scroll-mt-8">
      <SectionHeader icon={Heart} title="Soft Skills & Other" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-5 shadow-sm border border-gray-200 flex flex-col">
            <h3 className="text-sm font-semibold text-gray-900 pb-2 mb-3 border-b border-gray-200">{card.title}</h3>
            <ul className="space-y-2 text-sm text-gray-700 flex-1">
              {card.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-blue-600 mt-1 flex-shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
