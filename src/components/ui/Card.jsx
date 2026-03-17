const Card = ({ children, className = '', hover = true, padding = true }) => (
  <div className={`bg-white rounded-2xl border border-gray-100 shadow-card
    ${hover ? 'card-hover' : ''}
    ${padding ? 'p-6' : ''}
    ${className}`}>
    {children}
  </div>
)

export default Card
