import { Share2 } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function IntegrationSection() {
  const integrations = [
    { 
      withModule: 'SAP EWM', 
      interfaceType: 'Async event', 
      technology: 'IDoc/qRFC', 
      notes: 'Delivery handover, status sync' 
    },
    { 
      withModule: 'SAP SD', 
      interfaceType: 'Sync/Async', 
      technology: 'BAPI', 
      notes: 'Order & delivery integration' 
    },
    { 
      withModule: 'Carrier API', 
      interfaceType: 'API', 
      technology: 'API Gateway, SAP CPI', 
      notes: 'Rates & tracking' 
    },
    { 
      withModule: 'iPaas', 
      interfaceType: 'Middleware', 
      technology: 'SAP PO, SAP CPI', 
      notes: 'Nice-to-have deep experience' 
    },
  ];

  return (
    <section id="integration" className="scroll-mt-8">
      <SectionHeader icon={Share2} title="Integration Requirements" />
      <div className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]">
            <thead className="bg-[#1e3a8a] text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">With Module</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Interface Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Technology</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {integrations.map((int, index) => (
                <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{int.withModule}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{int.interfaceType}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{int.technology}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{int.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
