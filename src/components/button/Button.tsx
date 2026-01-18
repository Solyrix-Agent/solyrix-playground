import React, { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  accentColor?: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "outline";
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
  accentColor = "gold",
  children,
  className,
  disabled,
  variant = "primary",
  ...allProps
}) => {
  const baseStyles = "flex flex-row items-center justify-center text-xs font-medium px-4 py-2 rounded-md transition-all duration-200 active:scale-[0.98]";
  
  const variants = {
    primary: `bg-${accentColor}-300 text-gray-900 hover:bg-${accentColor}-200`,
    secondary: `bg-cream-300/10 text-cream-300 border border-cream-300/20 hover:bg-cream-300/15`,
    outline: `bg-transparent text-${accentColor}-400 border border-${accentColor}-400/50 hover:bg-${accentColor}-400/10`,
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${disabled ? "opacity-50 pointer-events-none" : ""} ${className}`}
      disabled={disabled}
      {...allProps}
    >
      {children}
    </button>
  );
};

