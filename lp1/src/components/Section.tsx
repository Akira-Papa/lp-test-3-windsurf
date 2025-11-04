import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'gray' | 'primary';
  padding?: 'sm' | 'md' | 'lg';
}

const Section: React.FC<SectionProps> = ({
  children,
  id,
  className = '',
  background = 'white',
  padding = 'md',
}) => {
  const baseClasses = 'w-full';
  
  const backgroundClasses = {
    white: 'bg-white',
    gray: 'bg-secondary-50',
    primary: 'bg-primary-50',
  };

  const paddingClasses = {
    sm: 'py-12',
    md: 'py-16 lg:py-24',
    lg: 'py-20 lg:py-32',
  };

  const classes = `${baseClasses} ${backgroundClasses[background]} ${paddingClasses[padding]} ${className}`;

  return (
    <section id={id} className={classes}>
      <div className="container">
        {children}
      </div>
    </section>
  );
};

export default Section;
