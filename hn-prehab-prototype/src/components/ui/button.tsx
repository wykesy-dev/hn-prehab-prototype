import * as React from 'react'
import { cn } from '../../utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: 'default' | 'outline'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant='default', asChild=false, ...props }, ref) => {
    const classes = cn('btn', variant === 'outline' ? 'btn-outline' : 'btn-primary', className)
    if (asChild) {
      // @ts-ignore
      return React.cloneElement(props.children, { className: cn('btn', variant==='outline'?'btn-outline':'btn-primary', props.children.props?.className) })
    }
    return <button ref={ref} className={classes} {...props} />
  }
)
Button.displayName = 'Button'
