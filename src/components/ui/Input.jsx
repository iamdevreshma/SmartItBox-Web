const Input = ({
  label, name, type = 'text', value, onChange,
  placeholder, required, error, hint, icon,
  as: Tag = 'input', rows = 4, options = [],
}) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label htmlFor={name} className="text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
    )}
    <div className="relative">
      {icon && (
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{icon}</span>
      )}
      {Tag === 'textarea' ? (
        <textarea
          id={name} name={name} value={value} onChange={onChange}
          placeholder={placeholder} required={required} rows={rows}
          className={`w-full border-2 rounded-xl px-4 py-3 text-sm font-inter resize-none transition-colors
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-orange-400'}
            focus:outline-none focus:ring-0`}
        />
      ) : Tag === 'select' ? (
        <select
          id={name} name={name} value={value} onChange={onChange}
          required={required}
          className={`w-full border-2 rounded-xl px-4 py-3 text-sm font-inter bg-white transition-colors appearance-none
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-orange-400'}
            focus:outline-none`}
        >
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : (
        <input
          id={name} name={name} type={type} value={value} onChange={onChange}
          placeholder={placeholder} required={required}
          className={`w-full border-2 rounded-xl px-4 py-3 text-sm font-inter transition-colors
            ${icon ? 'pl-10' : ''}
            ${error ? 'border-red-300 focus:border-red-500' : 'border-gray-200 focus:border-orange-400'}
            focus:outline-none focus:ring-0`}
        />
      )}
    </div>
    {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
)

export default Input
