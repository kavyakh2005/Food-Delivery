import React from 'react'

export default function Input({ label, type = 'text', placeholder, className = '', ...props }) {
  return (
    <div>
      {label && <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className={`w-full px-3 py-2 rounded-lg border border-slate-200 bg-white/60 dark:bg-slate-900/60 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-slate-600 transition placeholder:text-slate-400 ${className}`}
        {...props}
      />
    </div>
  )
}
