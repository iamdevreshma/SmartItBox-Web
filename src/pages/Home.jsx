import HeroSection from '../components/sections/HeroSection.jsx'
import StatsSection from '../components/sections/StatsSection.jsx'
import VideoSection from '../components/sections/VideoSection.jsx'
import ServicesSection from '../components/sections/ServicesSection.jsx'
import AutomationSection from '../components/sections/AutomationSection.jsx'
import ProductsSection from '../components/sections/ProductsSection.jsx'
import CaseStudiesSection from '../components/sections/CaseStudiesSection.jsx'
import TestimonialsSection from '../components/sections/TestimonialsSection.jsx'
import CTASection from '../components/sections/CTASection.jsx'
import TrustedBy from '../components/sections/TrustedBy.jsx'

const Home = () => (
  <div>
    <HeroSection />
    <TrustedBy />
    <StatsSection />
    <VideoSection />
    <ServicesSection />
    <AutomationSection />
    <ProductsSection />
    <CaseStudiesSection />
    <TestimonialsSection />
    <CTASection />
  </div>
)

export default Home
