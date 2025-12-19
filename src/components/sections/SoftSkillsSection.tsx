import { Heart } from 'lucide-react';
import SectionHeader from '../SectionHeader';

export default function SoftSkillsSection() {
  return (
    <section id="soft-skills" className="scroll-mt-8">
      <SectionHeader icon={Heart} title="Soft Skills & Other" />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Communication</h3>
          <p className="text-sm text-gray-700">
            Excellent written and verbal communication skills. Ability to present complex technical concepts to non-technical stakeholders.
          </p>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Leadership</h3>
          <p className="text-sm text-gray-700">
            Proven ability to lead functional teams and mentor junior consultants. Experience managing client relationships and expectations.
          </p>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Problem Solving</h3>
          <p className="text-sm text-gray-700">
            Strong analytical and problem-solving skills. Ability to troubleshoot complex HCM issues and provide effective solutions.
          </p>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Adaptability</h3>
          <p className="text-sm text-gray-700">
            Comfortable working in fast-paced environments. Quick learner with ability to adapt to new technologies and business processes.
          </p>
        </div>
      </div>
    </section>
  );
}
