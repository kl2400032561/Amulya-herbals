import React from "react";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ 
  children, 
  className = "", 
  ...props 
}) => {
  return (
    <section className={`py-12 md:py-20 lg:py-24 ${className}`} {...props}>
      {children}
    </section>
  );
};
