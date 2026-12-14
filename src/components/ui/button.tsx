import { cva, type VariantProps } from 'class-variance-authority';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Unified nocturnal obsidian + forest-emerald + antique-gold Flow Hover button system across Club Urmeneta.
 * - Sweeping diagonal circular flood fill (`before:` pseudo-element) on hover.
 * - Pure obsidian black surfaces accented with signature #103734 emerald & #C8B674 brushed gold.
 */
const buttonVariants = cva(
  [
    'group relative isolate z-0 inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full',
    'font-sans font-medium whitespace-nowrap select-none',
    'transition-[transform,scale,color,background-color] duration-500',
    'before:pointer-events-none before:absolute before:inset-0 before:-z-10',
    'before:translate-x-[150%] before:translate-y-[150%] before:scale-[2.5] before:rounded-[100%]',
    'before:transition-transform before:duration-700 before:ease-out before:content-[""]',
    'hover:scale-[1.03] hover:before:translate-x-[0%] hover:before:translate-y-[0%] active:scale-95',
    'disabled:pointer-events-none disabled:opacity-45 disabled:hover:scale-100 disabled:before:hidden',
    'motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:before:transition-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ].join(' '),
  {
    variants: {
      variant: {
        // Primary signature antique gold pill -> luminous champagne flood
        primary:
          'bg-[#C8B674] font-semibold text-[#0A0B0B] before:bg-[#E3D5A0] hover:text-[#0A0B0B]',
        // Matte obsidian graphite surface pill -> deep Club Urmeneta emerald / gold flood
        darkSurface:
          'bg-[#181A19] text-[#F2F2EE] before:bg-[#C8B674] hover:text-[#0A0B0B]',
        // Subtle signature Club Urmeneta forest emerald pill -> antique gold flood
        emerald:
          'bg-[#103734] text-[#F2F2EE] before:bg-[#C8B674] hover:text-[#0A0B0B]',
        // Elevated emerald pill for green Brand/Carta surfaces -> antique gold flood
        emeraldSurface:
          'bg-[#16423E] text-[#F2F2EE] before:bg-[#C8B674] hover:text-[#0A0B0B]',
        // Deep obsidian pill -> antique gold flood
        dark:
          'bg-[#141615] text-[#F2F2EE] before:bg-[#C8B674] hover:text-[#0A0B0B]',
        // Subtle gold-tinted dark pill -> antique gold flood
        tinted:
          'bg-[#C8B674]/14 text-[#E3D5A0] before:bg-[#C8B674] hover:text-[#0A0B0B]',
        // Elevated obsidian pill -> antique gold flood
        soft:
          'bg-[#1E2120] text-[#F2F2EE] before:bg-[#C8B674] hover:text-[#0A0B0B]',
        // Translucent ivory pill over Hero photography -> crisp light inversion
        heroGhost:
          'bg-[#FFFFFF]/10 text-[#F2F2EE] before:bg-[#F2F2EE] hover:text-[#0A0B0B]',
        // Circular icon controls across obsidian sections -> antique gold flood
        iconDark:
          'bg-[#181A19] text-[#F2F2EE] before:bg-[#C8B674] hover:scale-105 hover:text-[#0A0B0B]',
        iconLight:
          'bg-[#181A19] text-[#F2F2EE] before:bg-[#C8B674] hover:scale-105 hover:text-[#0A0B0B]',
      },
      size: {
        sm: 'h-9 px-4 text-xs tracking-[0.02em]',
        default: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-sm',
        icon: 'h-10 w-10 p-0',
        'icon-sm': 'h-8 w-8 p-0',
        'icon-lg': 'h-12 w-12 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonVariants>;

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return (
    <a className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
