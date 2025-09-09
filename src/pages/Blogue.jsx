import React, { useRef, useState } from 'react'
import BlogCards from '../components/Blogue/BlogCards'
import Footer from '../components/common/Footer'
import LargeNavbar from '../components/common/LargeNavbar'
import BlogHeroSection from '../components/Blogue/BlogHeroSection'

const Blogue = () => {
  return (
    <div>
      <LargeNavbar />
      <BlogHeroSection />
      <BlogCards />
      <Footer />
    </div>
  )
}

export default Blogue
