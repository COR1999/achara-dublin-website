import { ReactNode } from 'react';

type SectionBackground = 'white' | 'gray' | 'dark' | 'accent';
type SectionSize = 'sm' | 'md' | 'lg' | 'xl';

interface SectionProps {
  children: ReactNode;
  background?: SectionBackground;
  size?: SectionSize;
  className?: string;
  id?: string;
}

const getBackgroundStyles = (background: SectionBackground): string => {
  const backgrounds = {
    white: 'bg-white text-gray-900',
    gray: 'bg-gray-50 text-gray-900', 
    dark: 'bg-gray-900 text-white',
    accent: 'bg-yellow-50 text-gray-900',
  };
  return backgrounds[background];
};

const getSizeStyles = (size: SectionSize): string => {
  const sizes = {
    sm: 'py-12',
    md: 'py-16', 
    lg: 'py-20',
    xl: 'py-24',
  };
  return sizes[size];
};

export default function Section({
  children,
  background = 'white',
  size = 'lg',
  className = '',
  id,
}: SectionProps) {
  const backgroundStyles = getBackgroundStyles(background);
  const sizeStyles = getSizeStyles(size);
  const combinedStyles = `${backgroundStyles} ${sizeStyles} ${className}`.trim();

  return (
    <section id={id} className={combinedStyles}>
      <div className="max-w-6xl mx-auto px-4">
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  centered?: boolean;
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  className = '',
}: SectionHeaderProps) {
  const textAlign = centered ? 'text-center' : '';
  const marginBottom = subtitle ? 'mb-6' : 'mb-12';
  
  return (
    <div className={`${textAlign} ${marginBottom} ${className}`.trim()}>
      <h2 className="text-4xl md:text-5xl font-bold mb-6">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}