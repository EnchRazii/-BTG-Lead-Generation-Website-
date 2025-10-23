import { useState } from 'react'

import './App.css'
import Navbar from './component/Navbar'
import HeroSection from './component/HeroSection'
// import AboutSection from './component/AboutSection'
import Footer from './component/footer/Footer'
import Services from './component/services/Services'
import Features from './component/features/Features'
import PriceIndex from './component/priceindex/PriceIndex'
import Partners from './component/partners/Partners'
import InsurancePartners from './component/insurancepartners/InsurancePartners'
import UnderstandPolicy from './component/understandpolicy/UnderstandPolicy'
import CuratedContent from './component/curatedcontent/CuratedContent'
import FeedbackSection from './component/feedback/FeedbackSection'
import './component/feedback/FeedbackSection.css'
function App() {
  

  return (
    <>
     <Navbar />
     <HeroSection />
     {/* <AboutSection /> */}
     <Services />
     <Features />
     <PriceIndex />
  <Partners />
 
     <UnderstandPolicy />
  <CuratedContent />
  <FeedbackSection />
   <InsurancePartners />
     <Footer />
    </>
  )
}

export default App
