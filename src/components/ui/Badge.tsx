import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = "primary", 
  className = "", 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
  
  const variants = {
    primary: "bg-[var(--color-primary)] text-white",
    secondary: "bg-[var(--color-accent)] text-white",
    outline: "border border-[var(--color-primary)] text-[var(--color-primary)] bg-transparent",
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};
