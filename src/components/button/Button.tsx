import React, { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  accentColor?: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "outline";
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
  accentColor = "solyrix",
  children,
  className,
  disabled,
  variant = "primary",
  ...allProps
}) => {
  const baseStyles = "flex flex-row items-center justify-center text-xs font-medium px-4 py-2 rounded-md transition-all duration-200 active:scale-[0.98]";
  
  const variants = {
    primary: `bg-${accentColor}-500 text-white hover:bg-${accentColor}-600 shadow-sm`,
    secondary: `bg-navy-100/50 text-navy-600 border border-navy-200/50 hover:bg-navy-100`,
    outline: `bg-transparent text-${accentColor}-600 border border-${accentColor}-300 hover:bg-${accentColor}-50`,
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


