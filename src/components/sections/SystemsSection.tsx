import { Server } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function SystemsSection() {
  const cards = [
    {
      title: 'Primary',
      items: ['S/4HANA (public/private cloud)']
    },
    {
      title: 'Secondary',
      items: ['ECC on-prem (legacy lanes)']
    },
    {
      title: 'Landscape',
      items: ['TM, EWM, SD/MM, CPI/PO, Carrier APIs']
    },
    {
      title: 'Methodology',
      items: ['SAP Activate (Explore → Realize)', 'Agile / Scrum']
    },
    {
      title: 'Delivery Model',
      items: ['Implementation → Rollout → Support']
    },
    {
      title: 'Work Model',
      items: ['Hybrid', '2–3 days on-site']
    }
  ];

  return (
    <section id="systems" className="scroll-mt-8">
      <SectionHeader icon={Server} title="Systems & Deployment" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
