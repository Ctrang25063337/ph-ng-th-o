import React from 'react';

export const RichText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong
              key={idx}
              className="font-semibold text-[#20302B] dark:text-[#F2EFE6]"
            >
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={idx} className="italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};

export const SafeImage: React.FC<{
  src?: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}> = ({ src, alt, className = '', onClick }) => {
  const [failed, setFailed] = React.useState(false);

  React.useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F1F5EE] dark:bg-[#1B2E36] text-[#4E645D] dark:text-[#9FB5AE] px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display italic text-xl opacity-50 mb-1">AT</span>
        <span className="text-xs leading-relaxed max-w-[200px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      onClick={onClick}
      className={className}
    />
  );
};
