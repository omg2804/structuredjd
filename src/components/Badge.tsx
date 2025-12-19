interface BadgeProps {
  text: string;
  color: 'blue' | 'cyan' | 'gray' | 'green' | 'purple';
}

const colorClasses = {
  blue: 'bg-blue-100 text-blue-700',
  cyan: 'bg-cyan-100 text-cyan-700',
  gray: 'bg-gray-100 text-gray-700',
  green: 'bg-green-100 text-green-700',
  purple: 'bg-purple-100 text-purple-700'
};

export default function Badge({ text, color }: BadgeProps) {
  return (
    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${colorClasses[color]}`}>
      {text}
    </span>
  );
}
