import { Link } from 'react-router-dom'

const Button = ({
  children, to, onClick, variant = 'primary',
  size = 'md', className = '', type = 'button', disabled = false, fullWidth = false,
}) => {
  const sizes = {
    sm: 'px-5 py-2 text-xs',
    md: 'px-7 py-3 text-sm',
    lg: 'px-9 py-4 text-base',
    xl: 'px-11 py-5 text-lg',
  }

  const variants = {
    primary: 'btn-primary shadow-brand',
    outline: 'btn-outline',
    ghost: 'text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-full transition-colors',
    dark: 'bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all',
    white: 'bg-white text-orange-600 font-bold rounded-full hover:bg-orange-50 transition-all shadow-md',
  }

  const cls = `inline-flex items-center justify-center gap-2 font-bold transition-all duration-300
    ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`

  if (to) return <Link to={to} className={cls}>{children}</Link>
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  )
}

export default Button
