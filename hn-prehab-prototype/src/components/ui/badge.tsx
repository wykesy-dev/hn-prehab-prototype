import * as React from 'react'
import { cn } from '../../utils'
export const Badge = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('badge', className)} {...props} />
)
export const DestructiveBadge = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('badge badge-destructive', className)} {...props} />
)
