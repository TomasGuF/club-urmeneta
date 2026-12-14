import { cva, type VariantProps } from 'class-variance-authority';
import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/**
 * Unified nocturnal rounded-full pill tags & labels (zero borders, zero colored dots).
 */
const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full font-sans font-medium whitespace-nowrap select-none',
  {
    variants: {
      variant: {
        dark: 'bg-[#181A19] text-[#9D9F9A]',
        emerald: 'bg-[#103734] text-[#E3D5A0]',
        darkBrand: 'bg-[#C8B674]/16 text-[#E3D5A0]',
        solid: 'bg-[#C8B674] text-[#0A0B0B] font-semibold',
        subtle: 'bg-[#FFFFFF]/10 text-[#F2F2EE]',
      },
      size: {
        sm: 'px-3 py-1 text-[11px] tracking-[0.04em]',
        default: 'px-4 py-1.5 text-xs',
      },
    },
    defaultVariants: {
      variant: 'dark',
      size: 'default',
    },
  }
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}

export function SectionEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <span
        className="h-[1.5px] w-6 rounded-full bg-[#C8B674]"
        aria-hidden="true"
      />
      <span className="eyebrow text-[#C8B674]">{children}</span>
    </div>
  );
}
