// Reusable building blocks used across all 7 registration steps.
import React from 'react'

export function SectionHeading({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      {description && (
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      )}
    </div>
  )
}

export function Field({
  label,
  id,
  required,
  error,
  hint,
  children,
}: {
  label: string
  id: string
  required?: boolean
  error?: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {hint && <p className="text-xs text-gray-500 mb-1">{hint}</p>}
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  )
}

function inputBase(hasError?: string) {
  return `w-full rounded-lg border px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400
    focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent
    ${hasError ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white'}`
}

export function TextInput({
  id,
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
  error?: string
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={inputBase(error)}
    />
  )
}

export function Select({
  id,
  value,
  onChange,
  error,
  children,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  error?: string
  children: React.ReactNode
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={inputBase(error)}
    >
      {children}
    </select>
  )
}

export function Textarea({
  id,
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <textarea
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm
        text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2
        focus:ring-indigo-500 focus:border-transparent resize-none"
    />
  )
}

export function Divider({ label }: { label?: string }) {
  return (
    <div className="relative my-6">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-gray-200" />
      </div>
      {label && (
        <div className="relative flex justify-center text-xs">
          <span className="bg-white px-3 text-gray-400 uppercase tracking-wider">
            {label}
          </span>
        </div>
      )}
    </div>
  )
}
