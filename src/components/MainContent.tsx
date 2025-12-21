import JDOverview from './sections/JDOverview';
import JDRequirements from './sections/JDRequirements';
import ModulesSection from './sections/ModulesSection';
import SystemsSection from './sections/SystemsSection';
import IntegrationSection from './sections/IntegrationSection';
import ProjectPhasesSection from './sections/ProjectPhasesSection';
import WRICEFSection from './sections/WRICEFSection';
import SoftSkillsSection from './sections/SoftSkillsSection';
import ScreeningSection from './sections/ScreeningSection';
import KeywordsSection from './sections/KeywordsSection';
import SectionCard from './SectionCard';

export default function MainContent() {
  return (
    <main
      id="main-content"
      className="flex-1 bg-gray-50 overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto p-8 flex flex-col" style={{ gap: '28px' }}>
        <SectionCard>
          <JDOverview />
        </SectionCard>
        <SectionCard>
          <JDRequirements />
        </SectionCard>
        <SectionCard>
          <ModulesSection />
        </SectionCard>
        <SectionCard>
          <SystemsSection />
        </SectionCard>
        <SectionCard>
          <IntegrationSection />
        </SectionCard>
        <SectionCard>
          <ProjectPhasesSection />
        </SectionCard>
        <SectionCard>
          <WRICEFSection />
        </SectionCard>
        <SectionCard>
          <SoftSkillsSection />
        </SectionCard>
        <SectionCard>
          <ScreeningSection />
        </SectionCard>
        <SectionCard>
          <KeywordsSection />
        </SectionCard>
      </div>
    </main>
  );
}
