import { ButtonHTMLAttributes, FC, PropsWithChildren } from 'react';
import { cn } from 'cn';

const variants = {
  primary: 'bg-lime-600 text-white hover:bg-lime-600/80 disabled:bg-lime-600/60',
  secondary: 'bg-lime-600/10 text-lime-600 hover:bg-lime-600/20 disabled:bg-lime-600/5 disabled:text-lime-600/70',
} as const;

const sizes = {
  sm: 'px-2 py-1 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3',
} as const;

type Props = PropsWithChildren &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    size?: keyof typeof sizes;
    variant?: keyof typeof variants;
  };

export const Button: FC<Props> = ({ children, size = 'md', variant = 'primary', className, ...rest }) => {
  return (
    <button
      className={cn(
        'rounded-xl font-medium transition-all not-disabled:cursor-pointer not-disabled:active:translate-y-0.5',
        sizes[size],
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
};
