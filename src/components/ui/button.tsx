import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { tv, type VariantProps } from 'tailwind-variants';

const button = tv({
  base: [
    'inline-flex shrink-0 items-center justify-center gap-1.5',
    'border border-transparent text-sm font-medium whitespace-nowrap',
    'transition-colors outline-none select-none',
    'focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
    'disabled:pointer-events-none disabled:opacity-50',
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground hover:bg-primary/90',
      accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
      outline: 'border-border bg-transparent text-foreground hover:bg-muted',
      ghost: 'text-foreground hover:bg-muted',
      destructive: 'bg-destructive/10 text-destructive hover:bg-destructive/20',
      link: 'text-primary underline-offset-4 hover:underline',
    },
    size: {
      sm: 'h-8 rounded-sm px-3 text-[0.8rem]',
      default: 'h-10 rounded-sm px-4',
      lg: 'h-12 rounded-sm px-6 text-base',
      icon: 'size-10 rounded-sm',
    },
    shape: {
      default: '',
      pill: 'rounded-full',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'default',
    shape: 'default',
  },
});

type ButtonProps = Omit<ButtonPrimitive.Props, 'className'> &
  VariantProps<typeof button> & { className?: string };

function Button({ className, variant, size, shape, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={button({ variant, size, shape, className })}
      {...props}
    />
  );
}

export { Button, button as buttonVariants };
