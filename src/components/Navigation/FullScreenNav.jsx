import React, { use, useContext, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useNavigate } from "react-router-dom";
import { NavbarColorContext, NavbarContext } from '../Context/NavContext'

const FullScreenNav = () => {
  const navigate = useNavigate();

  const fullNavLinksRef = useRef(null)
  const fullScreenRef = useRef(null)

  const [navOpen, setNavOpen] = useContext(NavbarContext)

  function gsapAnimation() {
    const tl = gsap.timeline()
    tl.to('.fullscreennav', {
      display: 'block',
      height: '100vh', 
      duration: 0

    })
    tl.to('.stairing', {
      delay: 0.2,
      height: '100%',
      stagger: {
        amount: -0.3
      }
    })
    tl.to('.link', {
      opacity: 1,
      rotateX: 0,
      stagger: {
        amount: 0.3
      }
    })
    tl.to('.navlink', {
      opacity: 1
    })
  }
  function gsapAnimationReverse() {
    const tl = gsap.timeline()
    tl.to('.link', {
      opacity: 0,
      rotateX: 90,
      stagger: {
        amount: 0.1
      }
    })
    tl.to('.stairing', {
      height: 0,
      stagger: {
        amount: 0.1
      }
    })
    tl.to('.navlink', {
      opacity: 0
    })
    tl.to('.fullscreennav', {
      display: 'none',
      height: '0vh',
      duration: 0.1
    })
  }
  useGSAP(function () {
    if (navOpen) {

      gsapAnimation()
    } else {

      gsapAnimationReverse()

    }
  }, [navOpen])
  const handleNavLinkClick = (path) => {
    navigate(path);
    setNavOpen(false);
  };
    
  return (
    <div ref={fullScreenRef} id='fullscreennav' className='fullscreennav  h-screen overflow-hidden bg-black text-white' >
      <div className='h-screen w-full fixed'>
        <div className='h-full w-full flex'>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
          <div className='stairing h-full w-1/5 bg-black'></div>
        </div>
      </div>

      <div ref={fullNavLinksRef} className='relative'>
        <div className='navlink flex w-full justify-between items-start'>
          <div  onClick={() => navigate("/")} className='p-3'>
            <svg xmlns="http://www.w3.org/2000/svg" width="103" height="44" viewBox="0 0 103 44">
              <path fill='white' fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
            </svg>
          </div>
          <div className='m-3 lg:h-32 h-20 w-20 lg:w-32 relative cursor-pointer' onClick={() => {
            setNavOpen(false)
          }}>
            <div className='lg:h-44 h-28 lg:w-1 w-0.5 -rotate-45 origin-top absolute bg-white'></div>
            <div className='lg:h-44 h-28 lg:w-1 w-0.5 right-0 rotate-45 origin-top absolute bg-white'></div>
          </div>

        </div>

        <div className='mt-30 lg:mt-2.5'>
          <div onClick={() => handleNavLinkClick("/projects")} className='link origin-top relative border-t-1 border-white'>
            <h1 className='font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.5] lg:pt-10 pt-3 uppercase'>Projets</h1>
            
            <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout voir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout voir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
              </div>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout voir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout voir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
              </div>

            </div>

          </div>

          <div onClick={() => handleNavLinkClick("/agence")} className='link origin-top relative mt-2 border-t-1 border-white'>
            <h1 className='font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.5] lg:pt-10 pt-3 uppercase'>Agence</h1>
            <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout savoir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/teamMembers/blank_copie_2-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout savoir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/teamMembers/MEL_640X290-640x290.jpg" alt="" />
              </div>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout savoir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/teamMembers/blank_copie_2-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour Tout savoir</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/teamMembers/MEL_640X290-640x290.jpg" alt="" />
              </div>

            </div>

          </div>

          <div onClick={() => handleNavLinkClick("/contact")} className='link origin-top relative mt-2 border-t-1 border-white'>
            <h1 className='font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.5] lg:pt-10 pt-3 uppercase'>Contact</h1>
            <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour envoyer un fax</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour envoyer un fax</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
              </div>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour envoyer un fax</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Pour envoyer un fax</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
              </div>

            </div>

          </div>

          <div onClick={() => handleNavLinkClick("/blogue")} className='link origin-top relative mt-2 pb-3 border-y-1 border-white'>
            <h1 className='font-[font2] text-5xl lg:text-[8vw] text-center lg:leading-[0.5] lg:pt-10 pt-3 uppercase'>Blogue</h1>
            <div className='moveLink absolute text-black flex top-0 bg-[#D3FD50]'>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Lire les articles</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b-640x290.png" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Lire les articles</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif" alt="" />
              </div>
              <div className='moveX flex items-center'>
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Lire les articles</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b-640x290.png" alt="" />
                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-3 pt-4 uppercase'>Lire les articles</h2>
                <img className='lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover' src="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif" alt="" />
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default FullScreenNav
