'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-discipline-gold disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'bg-discipline-gold text-discipline-black hover:bg-discipline-black hover:text-discipline-gold border border-discipline-gold',
        secondary:
          'bg-transparent text-discipline-black border border-discipline-black hover:bg-discipline-black hover:text-discipline-white',
        ghost:
          'bg-transparent text-discipline-white border border-discipline-white hover:bg-discipline-white hover:text-discipline-black',
        'ghost-dark':
          'bg-transparent text-discipline-black border border-discipline-black hover:bg-discipline-black hover:text-discipline-white',
      },
      size: {
        sm: 'h-9 px-5 text-[10px]',
        md: 'h-12 px-8',
        lg: 'h-14 px-10 text-sm',
        xl: 'h-16 px-12 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
