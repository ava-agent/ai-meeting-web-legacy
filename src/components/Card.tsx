import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
  shadow?: 'none' | 'soft' | 'medium' | 'large'
}

const Card = ({
  children,
  className = '',
  hover = false,
  padding = 'md',
  shadow = 'soft'
}: CardProps) => {
  const baseClasses = 'bg-white rounded-2xl border border-gray-100 transition-all duration-300'

  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }

  const shadowClasses = {
    none: '',
    soft: 'shadow-soft',
    medium: 'shadow-medium',
    large: 'shadow-large'
  }

  const hoverClass = hover ? 'hover:shadow-large hover:-translate-y-1' : ''

  const classes = `${baseClasses} ${paddingClasses[padding]} ${shadowClasses[shadow]} ${hoverClass} ${className}`

  return (
    <div className={classes}>
      {children}
    </div>
  )
}

export default Card


