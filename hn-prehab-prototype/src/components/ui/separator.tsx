import * as React from 'react'
import { cn } from '../../utils'
export const Separator = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('separator', className)} {...props} />
)
