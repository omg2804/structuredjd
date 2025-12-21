import { ReactNode } from 'react';

interface SectionCardProps {
  children: ReactNode;
}

export default function SectionCard({ children }: SectionCardProps) {
  return (
    <div 
      className="bg-white rounded-2xl"
      style={{
        border: '1px solid #E2E2E3',
        borderRadius: '16px',
        padding: '24px'
      }}
    >
      {children}
    </div>
  );
}

