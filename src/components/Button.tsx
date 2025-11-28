// import React from 'react';

// interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
//   variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
//   size?: 'sm' | 'md' | 'lg';
//   fullWidth?: boolean;
//   icon?: React.ReactNode;
// }

// export const Button: React.FC<ButtonProps> = ({
//   children,
//   variant = 'primary',
//   size = 'md',
//   fullWidth = false,
//   className = '',
//   icon,
//   ...props
// }) => {
//   const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
//   const variants = {
//     primary: "bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500",
//     secondary: "bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-500",
//     outline: "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-brand-500",
//     ghost: "bg-transparent text-gray-600 hover:bg-gray-100 hover:text-gray-900",
//     white: "bg-white text-gray-900 hover:bg-gray-50 focus:ring-brand-500"
//   };

//   const sizes = {
//     sm: "px-3 py-1.5 text-sm",
//     md: "px-4 py-2 text-base",
//     lg: "px-6 py-3 text-lg"
//   };

//   const widthClass = fullWidth ? "w-full" : "";

//   return (
//     <button
//       className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
//       {...props}
//     >
//       {icon}
//       {children}
//     </button>
//   );
// };


import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  icon,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500 border border-transparent",
    secondary: "bg-accent-500 text-white hover:bg-accent-600 focus:ring-accent-500 border border-transparent",
    outline: "border border-gray-300 dark:border-gray-600 bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 focus:ring-brand-500",
    ghost: "bg-transparent text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white",
    white: "bg-white dark:bg-gray-800 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 focus:ring-brand-500 border border-gray-200 dark:border-gray-700"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
};
