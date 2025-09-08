import { ReactNode } from 'react';

type CardVariant = 'default' | 'highlight' | 'dark' | 'accent';
type CardSize = 'sm' | 'md' | 'lg';

interface InfoCardProps {
  icon?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  variant?: CardVariant;
  size?: CardSize;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

const getVariantStyles = (variant: CardVariant): string => {
  const variants = {
    default: 'bg-white border border-gray-100 text-gray-900',
    highlight: 'bg-gray-50 text-gray-900',
    dark: 'bg-gray-800 text-white',
    accent: 'bg-yellow-50 border border-yellow-100 text-gray-900',
  };
  return variants[variant];
};

const getSizeStyles = (size: CardSize): string => {
  const sizes = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };
  return sizes[size];
};

export default function InfoCard({
  icon,
  title,
  subtitle,
  description,
  variant = 'default',
  size = 'md',
  className = '',
  onClick,
  hoverable = false,
}: InfoCardProps) {
  const variantStyles = getVariantStyles(variant);
  const sizeStyles = getSizeStyles(size);
  const hoverStyles = hoverable || onClick ? 'hover:shadow-lg transition-shadow duration-300' : '';
  const clickableStyles = onClick ? 'cursor-pointer' : '';
  
  const combinedStyles = `
    rounded-lg ${variantStyles} ${sizeStyles} ${hoverStyles} ${clickableStyles} ${className}
  `.trim();

  const content = (
    <>
      {icon && (
        <div className="text-4xl mb-4 text-center">
          {icon}
        </div>
      )}
      
      <div className="text-center">
        {typeof title === 'string' ? (
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
        ) : (
          <div className="mb-2">{title}</div>
        )}
        
        {subtitle && (
          <div className="text-sm font-medium mb-3 opacity-75">
            {subtitle}
          </div>
        )}
        
        {description && (
          <div className="text-sm opacity-80 leading-relaxed">
            {description}
          </div>
        )}
      </div>
    </>
  );

  if (onClick) {
    return (
      <button onClick={onClick} className={combinedStyles}>
        {content}
      </button>
    );
  }

  return (
    <div className={combinedStyles}>
      {content}
    </div>
  );
}

interface StatCardProps {
  value: ReactNode;
  label: ReactNode;
  variant?: CardVariant;
  className?: string;
}

export function StatCard({
  value,
  label,
  variant = 'default',
  className = '',
}: StatCardProps) {
  return (
    <InfoCard
      title={
        <div className="text-3xl font-bold">{value}</div>
      }
      description={
        <div className="text-sm opacity-75">{label}</div>
      }
      variant={variant}
      size="md"
      className={className}
    />
  );
}