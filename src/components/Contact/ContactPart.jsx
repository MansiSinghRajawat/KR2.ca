import React, { useState, useEffect } from 'react';


function ContactPart({ word1, word2 }) {
  const socialLinks = [
    { name: 'FB', href: "https://www.facebook.com/K72.ca/" }, 
    { name: 'IG', href: 'https://www.instagram.com/k72_creation/' }, 
    { name: 'IN', href: 'https://www.linkedin.com/company/k72' }, 
    { name: 'BE', href: 'https://www.behance.net/agenceK72' }, 
  ];
  

  const [rotate, setRotate] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        setRotate(10);
      } else if (currentScrollY < lastScrollY) {
        setRotate(-10);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);


  return (
    <div className="bg-black text-white overflow-x-hidden overflow-y-hidden min-h-screen flex flex-col relative">
  

      <main className=" flex-grow flex flex-col justify-center items-center text-center p-4 md:px-8 pt-20 ">
        <h1 className="font-[font2] text-4xl md:text-7xl lg:text-[10vw] font-bold leading-[8.5vw] uppercase">
          {/* POUR<br />PARLER DE<br />VOTRE<br />PROJET */}
          POUR<br />PARLER DE<br />{word1}<br />{word2}
        </h1>
      </main>

      <div class=" flex flex-col md:flex-row justify-center md:justify-between items-center text-center md:text-left font-bold p-4 md:p-8 text-sm md:text-base">
        <div class="mb-4 md:mb-0">
          <p>Dans un écran ou un bureau.<br />
            Chez vous. Chez nous.<br />
            Partout.</p>
        </div>
        <div class="md:text-right">
          <p>525 Av. Viger O - Suite 400</p>
          <p>Montréal, QC H2Z 1G6 &rarr;</p>
        </div>
      </div>
      <div
        style={{
          transform: `rotate(${rotate}deg)`,
          transition: "transform 0.5s ease-out",
        }}
        className=" mt-25 h-auto lg:h-38 md:h-20 bg-[#D3FD50] overflow-hidden w-full text-black origin-center"
      >
        <div className="moving flex items-center">
          <span className=" text-[8vw] lg:leading-[10vw] uppercase font-[font2]">
            bonjour@k72.ca
          </span>
          <img
            className="lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover"
            src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg"
            alt=""
          />
          <span className=" text-[8vw] leading-[10vw] uppercase font-[font2]">
            bonjour@k72.ca
          </span>
          <img
            className="lg:h-25 h-14 rounded-full shrink-0 lg:w-60 w-32 object-cover"
            src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg"
            alt=""
          />
          <span className=" text-[8vw] leading-[10vw] uppercase font-[font2]">
            bonjour@k72.ca
          </span>
        </div>
      </div>
     
      <div className="bg-black text-white flex flex-col items-center justify-center min-h-40 mt-8 mb-30 md:my-40  ">
        <p className="text-lg my-8 uppercase tracking-wider">SUIVEZ-NOUS</p>
        <div className="flex space-x-4">
          {socialLinks.map((link) => (
            <div className='flex items-center justify-center'>
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                   w-16 h-16           
                   text-xl                
                   sm:w-24 sm:h-24       
                   sm:text-3xl           
                   md:w-32 md:h-32       
                   md:text-5xl           
                   lg:w-40 lg:h-20       
                   lg:text-7xl           
                   
                   border-2 border-white rounded-4xl font-bold
                   hover:border-[#D3FD50] hover:text-[#D3FD50]
                   focus:border-[#D3FD50] focus:text-[#D3FD50]
                   transition-colors duration-300 ease-in-out
                   flex items-center justify-center"
                aria-label={`Follow us on ${link.name}`}
              >
                {link.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>

  );
}

export default ContactPart;
