import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { hideToast } from '../../store/slices/uiSlice.js'
import { FaCheckCircle, FaTimesCircle, FaInfoCircle, FaExclamationTriangle, FaTimes } from 'react-icons/fa'

const icons = {
  success: <FaCheckCircle className="text-green-500 text-lg shrink-0" />,
  error:   <FaTimesCircle className="text-red-500 text-lg shrink-0" />,
  info:    <FaInfoCircle className="text-blue-500 text-lg shrink-0" />,
  warning: <FaExclamationTriangle className="text-yellow-500 text-lg shrink-0" />,
}

const borders = {
  success: 'border-green-200',
  error:   'border-red-200',
  info:    'border-blue-200',
  warning: 'border-yellow-200',
}

const Toast = () => {
  const dispatch = useDispatch()
  const { toast } = useSelector(s => s.ui)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => dispatch(hideToast()), 3500)
    return () => clearTimeout(t)
  }, [toast, dispatch])

  if (!toast) return null

  return (
    <div className="fixed top-24 right-4 z-[9999] animate-slide-down">
      <div className={`flex items-center gap-3 bg-white border ${borders[toast.type] || 'border-gray-200'} rounded-2xl shadow-card-hover px-5 py-3.5 max-w-sm`}>
        {icons[toast.type] || icons.info}
        <p className="text-sm font-semibold text-gray-800 flex-1">{toast.message}</p>
        <button onClick={() => dispatch(hideToast())}
          className="text-gray-400 hover:text-gray-600 transition-colors ml-2">
          <FaTimes className="text-xs" />
        </button>
      </div>
    </div>
  )
}

export default Toast
