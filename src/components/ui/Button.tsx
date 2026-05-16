import { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

type BaseProps = {
  variant?: 'primary' | 'outline' | 'outline-white'
  children: React.ReactNode
  className?: string
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never }
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type Props = ButtonProps | AnchorProps

const variantClasses = {
  primary:
    'bg-brand-gold text-brand-black font-semibold hover:bg-brand-gold-lt transition-colors duration-150',
  outline:
    'border border-brand-black text-brand-black font-semibold hover:bg-brand-black hover:text-white transition-colors duration-150',
  'outline-white':
    'border border-white text-white font-semibold hover:bg-white hover:text-brand-navy transition-colors duration-150',
}

const base = 'inline-flex items-center justify-center px-6 py-3 rounded-sm text-sm'

export default function Button({ variant = 'primary', children, className = '', ...props }: Props) {
  const classes = `${base} ${variantClasses[variant]} ${className}`

  if ('href' in props && props.href) {
    const { href, ...rest } = props as AnchorProps
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
