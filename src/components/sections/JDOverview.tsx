import { Briefcase, MapPin, TrendingUp, BarChart } from 'lucide-react';
import CircularProgress from '../CircularProgress';
import SectionHeader from '../SectionHeader';

export default function JDOverview() {
  return (
    <section id="overview" className="scroll-mt-8">
      <SectionHeader icon={BarChart} title="JD Overview" />
      <div className="flex items-start justify-between gap-8">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Job Title: SAP HCM Functional Consultant
          </h1>

          <div className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
              <Briefcase className="w-4 h-4" />
              Full-Time
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
              <MapPin className="w-4 h-4" />
              California, USA
            </span>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              Senior
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Primary Focus</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>SAP HCM Implementation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Payroll Configuration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Time Management</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Secondary Focus</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Benefits Administration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>Organizational Management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>ESS/MSS Portals</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-200">
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Experience</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>8+ years SAP HCM</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>5+ Full Lifecycle Projects</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  <span>SuccessFactors Integration</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex-shrink-0">
          <CircularProgress percentage={80} />
        </div>
      </div>
    </section>
  );
}
