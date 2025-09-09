import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import LargeNavbar from '../components/common/LargeNavbar'


const Agence = () => {

  gsap.registerPlugin(ScrollTrigger)

  const imageDivRef = useRef(null)
  const imageRef = useRef(null)

  const imageArray = [
    'https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Olivier_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Lawrence_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/HugoJoseph_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/ChantalG_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MyleneS_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/SophieA_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg',
    'https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg',
  ]

  useGSAP(function () {

    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,
        // markers: true,
        start: 'top 28%',
        end: 'top -100%',
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: 'transform',
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (elem) => {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length)
          } else {
            imageIndex = imageArray.length - 1
          }
          imageRef.current.src = imageArray[imageIndex]
        }
      }
    })
  })


  return (
    <>
      <LargeNavbar />
      <div className='parent text-black relative'>
        <div id='page1' className='py-1 '>
          <div ref={imageDivRef} class="absolute top-1/12 overflow-hidden lg:h-[20vw] h-[30vw] lg:rounded-3xl rounded-xl lg:w-[15vw] w-[25vw] lg:left-[30vw] left-[30vw]">

            <img ref={imageRef} class="h-full object-cover w-full" src="https://k72.ca/uploads/teamMembers/Carl_480x640-480x640.jpg" alt="" />
          </div>
          <div className='relative font-[font2]'>
            <div className='lg:mt-[60vh] mt-[20vh] '>
              <h1 className='text-[18vw] text-center uppercase leading-[16vw]'>Soixan7e <br />
                Douze</h1>
            </div>
            <div className='lg:pl-[40%] lg:mt-15 mt-4 p-3'>
              <p className='lg:text-5xl text-xl '>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
            </div>
          </div>
        </div>


        <div id='page2' className=" h-screen">
          <div className="font-[font2] p-5 lg:mx-40 ">
            <div className="flex flex-wrap justify-between mb-12 lg:mb-20">
              <div className="mb-5 lg:mb-0">
                <h2 className="text-2xl lg:text-3xl font-semibold mb-2 lg:mb-4">Expertise</h2>
              </div>
              <div>
                <ul className="list-none p-0 m-0 text-xl">
                  <li className="mb-1">Stratégie</li>
                  <li className="mb-1">Publicité</li>
                  <li className="mb-1">Branding</li>
                  <li className="mb-1">Design</li>
                  <li className="mb-1">Contenu</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap justify-around gap-8 lg:gap-12">
              <div className="flex-1 min-w-[280px] max-w-[400px]">
                <p className="text-base lg:text-lg leading-relaxed">
                  Nos projets_ naissent dans l'humilité, grandissent dans la curiosité et vivent grâce à la créativité sous toutes ses formes.
                </p>
              </div>
              <div className="flex-1 min-w-[280px] max-w-[400px]">
                <p className="text-base lg:text-lg leading-relaxed">
                  Notre création_ bouillonne dans un environnement où le talent a le goût d'explorer. Où on se sent libre d'être la meilleure version de soi-même.
                </p>
              </div>
              <div className="flex-1 min-w-[280px] max-w-[400px]">
                <p className="text-base lg:text-lg leading-relaxed">
                  Notre culture_ c'est l'ouverture aux autres. Point. Tout l'équipage participe à bâtir une agence dont on sont fiers.
                </p>
              </div>
            </div>
          </div>
          {/* <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Velit natus, possimus itaque non nulla molestiae modi, quis saepe amet omnis doloremque facere consectetur iusto recusandae, qui ut delectus quia laborum id repudiandae aliquid. Neque quibusdam eos qui voluptatum error fugiat architecto itaque adipisci et numquam nam dolor maiores illo nisi voluptatem labore, vel delectus a reprehenderit. Ea, nulla unde beatae est autem maxime ullam distinctio harum suscipit vitae accusamus. Ipsam provident fugiat sequi quam vero eligendi quisquam dolor dicta totam blanditiis mollitia labore cumque, maiores enim, autem consectetur voluptate exercitationem. Architecto, dolor eveniet nam consequuntur amet quas laudantium voluptatum voluptate.</p> */}


        </div>
      </div>
    </>
  )
}

export default Agence