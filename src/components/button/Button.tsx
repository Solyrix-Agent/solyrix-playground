import React, { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  accentColor?: string;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "outline";
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: React.FC<ButtonProps> = ({
  accentColor = "primary",
  children,
  className,
  disabled,
  variant = "primary",
  ...allProps
}) => {
  const baseStyles = "flex flex-row items-center justify-center text-xs font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 active:scale-[0.97]";

  const variants = {
    primary: `bg-${accentColor}-500 text-white hover:bg-${accentColor}-600`,
    secondary: `glass-light text-theme-primary border-theme-secondary hover:border-theme-accent`,
    outline: `bg-transparent text-${accentColor}-400 hover:bg-${accentColor}-500/10`,
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${disabled ? "opacity-40 pointer-events-none cursor-not-allowed" : "cursor-pointer"} ${className}`}
      disabled={disabled}
      {...allProps}
    >
      {children}
    </button>
  );
};


