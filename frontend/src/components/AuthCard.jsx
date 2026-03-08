import React from 'react'

export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg bg-white/70 dark:bg-slate-900/70 ring-1 ring-slate-900/5 backdrop-blur-sm">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-white font-bold shadow">Z</div>
          <div>
            <h1 className="text-2xl font-semibold leading-tight">{title}</h1>
            {subtitle && <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
        </div>

        <div className="space-y-4">{children}</div>

        {footer && <div className="mt-6 text-sm text-slate-500 dark:text-slate-400">{footer}</div>}
      </div>
    </div>
  )
} 
