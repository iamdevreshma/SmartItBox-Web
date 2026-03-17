const logos = [
  'RetailMart', 'StaffingPro', 'FinServe', 'EduTech Ltd',
  'CloudBase', 'HealthPlus', 'AgriSmart', 'LogiTrack',
]

const TrustedBy = () => (
  <section className="py-10 bg-white border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-4">
      <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-7">
        Trusted by 200+ Companies Across India
      </p>
      <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4">
        {logos.map((logo) => (
          <div key={logo}
            className="text-gray-300 font-black text-lg font-poppins hover:text-orange-400 transition-colors cursor-default select-none">
            {logo}
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default TrustedBy
