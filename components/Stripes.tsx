import React from 'react';

interface StripesProps {
  className?: string;
  color?: string;
  rotation?: number;
}

export const Stripes: React.FC<StripesProps> = ({ className = "", color = "currentColor", rotation = 45 }) => {
  return (
    <div className={`overflow-hidden ${className}`} style={{ opacity: 0.8 }}>
       <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`stripe-pattern-${rotation}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform={`rotate(${rotation})`}>
            <rect width="2" height="10" fill={color} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#stripe-pattern-${rotation})`} />
      </svg>
    </div>
  );
};