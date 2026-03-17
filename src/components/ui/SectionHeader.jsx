const SectionHeader = ({ badge, title, highlight, subtitle, center = true }) => (
  <div className={`mb-14 ${center ? 'text-center' : ''}`}>
    {badge && (
      <div className={`inline-flex items-center gap-2 bg-orange-100 text-orange-700 text-xs font-bold px-4 py-1.5 rounded-full mb-4 ${center ? 'mx-auto' : ''}`}>
        {badge}
      </div>
    )}
    <div className={`section-divider mb-4 ${center ? 'mx-auto' : ''}`} />
    <h2 className="text-3xl md:text-4xl font-black font-poppins text-gray-900 mb-3">
      {title}{' '}
      {highlight && <span className="gradient-text">{highlight}</span>}
    </h2>
    {subtitle && (
      <p className={`text-gray-500 text-base leading-relaxed ${center ? 'max-w-xl mx-auto' : 'max-w-xl'}`}>
        {subtitle}
      </p>
    )}
  </div>
)

export default SectionHeader
