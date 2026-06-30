import * as React from 'react';
import { cn } from '../../lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-cyan-300 text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.24)] hover:bg-teal-200',
  secondary:
    'border-white/10 bg-white/[0.07] text-white hover:border-cyan-300/40 hover:bg-white/[0.11]',
  ghost: 'border-transparent bg-transparent text-slate-300 hover:bg-white/[0.07] hover:text-white',
  outline:
    'border-cyan-300/30 bg-cyan-300/[0.05] text-cyan-100 hover:border-cyan-200/60 hover:bg-cyan-300/[0.1]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs',
  md: 'h-11 px-5 text-sm',
  lg: 'h-[3.25rem] px-6 text-sm md:h-14 md:px-7 md:text-base',
  icon: 'size-11 p-0',
};

export const buttonStyles = ({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) =>
  cn(
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 disabled:pointer-events-none disabled:opacity-50',
    variantStyles[variant],
    sizeStyles[size],
    className,
  );

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  ),
);

Button.displayName = 'Button';
