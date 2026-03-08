import React from 'react'

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'w-full inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition'
  const variants = {
    primary: 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200',
    amber: 'bg-amber-600 text-white hover:bg-amber-500',
    ghost: 'bg-transparent text-slate-700 dark:text-slate-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-700'
  }
  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} {...props}>
      {children}
    </button>
  )
}
