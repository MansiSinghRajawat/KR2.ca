import React from 'react'
import LargeNavbar from '../components/common/LargeNavbar'
import ProjectCards from '../components/Projects/ProjectCards'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import Footer from '../components/common/Footer'

const Projects = () => {
   const projects = [{
    image1: 'https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_1280x960-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---Thumbnail-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/OKA/OKA_thumbnail-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/Opto/thumbnailimage_opto-1280x960.jpg'
  }, {
    image1: 'https://k72.ca/uploads/caseStudies/LAMAJEURE_-_Son_sur_mesure/chalaxeur-thumbnail_img-1280x960.jpg',
    image2: 'https://k72.ca/uploads/caseStudies/SHELTON/thumbnailimage_shelton-1280x960.jpg'
  },{
    image1:'https://k72.ca/uploads/caseStudies/Opto_Reseau_Brand/opto_thumbnail2-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/COUP_FUMANT/CF_thumbnail-1280x960.jpg'
  },{
    image1:'https://k72.ca/uploads/caseStudies/BEST/BEST_site_menu_Thumbnail-1280x960.jpg',
    image2:'https://k72.ca/uploads/caseStudies/A_table/thumbnailimage_atable2-1280x960.jpg'
  },{
    image1:'https://k72.ca/uploads/caseStudies/BAnQ_100TEMPS/100temps_Thumbnail-1280x960.jpg',
    image2:'	https://k72.ca/uploads/caseStudies/CRISIS24/crisis24_behance_1920X1200_cartes-1280x960.jpg'
  },]

  gsap.registerPlugin(ScrollTrigger)

  useGSAP(function () {
    gsap.from('.hero',{
      height:'100px',
      stagger:{
        amount:0.4
      },
      scrollTrigger:{
        trigger:'.heroParent',
        // markers:true,
        start:'top 100% ',
        end:'top -150%',
        scrub:true
      }
    })
  })

  return (
    <div>
      <LargeNavbar />
      <div className='px-2'>
        <div className='mt-65 sm:mt-30 md:mt-60 lg:mt-40 xl:mt-70'>
          <h1 className=' font-[font2] text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[6vw] xl:text-[10vw] uppercase text-black '>
            Projets
          </h1>
        </div>
       
        <div className='-mt-3 sm:-mt-8 md:-mt-6 lg:-mt-4 xl:-mt-15 heroParent'>
         {projects.map(function (elem,index) {
          return <div key={index} className='hero w-full mb-3 flex flex-col md:flex-row gap-3 md:h-[400px]'>
           <ProjectCards image1={elem.image1} image2={elem.image2}/>
           </div>
         })}

        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default Projects
