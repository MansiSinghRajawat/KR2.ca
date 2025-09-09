import React,{useState} from 'react'
import { useNavigate } from "react-router-dom";

const Footer = () => {
   const navigate = useNavigate();
    const [hoveredItem, setHoveredItem] = useState(null);

   const socialLinks = [
    { name: 'FB', href: "https://www.facebook.com/K72.ca/" }, 
    { name: 'IG', href: 'https://www.instagram.com/k72_creation/' }, 
    { name: 'IN', href: 'https://www.linkedin.com/company/k72' }, 
    { name: 'BE', href: 'https://www.behance.net/agenceK72' }, 
  ];

  const navLinks = [
    { name: 'POLITIQUE DE CONFIDENTIALITÉ', href: 'https://k72.ca/politique-de-confidentialite' },
    { name: 'AVIS DE CONFIDENTIALITÉ', href: 'https://k72.ca/avis-de-confidentialite' },
    { name: 'RAPPORT ÉTHIQUE', href: 'https://k72.ca/avis-de-confidentialite' },
    { name: 'OPTIONS DE CONSENTEMENT', href: '#' },
  ];
  return (
    <footer className="bg-black text-white p-4 sm:p-6 lg:p-8 font-[font2]">
      <div className="container mx-auto">
      
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <div className="flex space-x-2 sm:space-x-4 mb-4 sm:mb-0">
            {socialLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`flex items-center justify-center w-16 h-16           
                   text-xl                
                   sm:w-20 sm:h-10       
                   sm:text-3xl           
                   md:w-24 md:h-14       
                   md:text-3xl           
                   lg:w-25 lg:h-16       
                   lg:text-4xl           
                   
                    rounded-4xl font-bold  border-2 ${
                  hoveredItem === `social-${index}`
                    ? 'border-[#D3FD50] text-[#D3FD50]'
                    : 'border-white text-white'
                } transition-colors duration-300`}
                onMouseEnter={() => setHoveredItem(`social-${index}`)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => console.log(`${link.name} clicked!`)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="#"
            className={`flex items-center px-4 text-4xl py-2 sm:px-6 sm:py-3 rounded-full border-2 ${
              hoveredItem === 'contact'
                ? 'border-[#D3FD50] text-[#D3FD50]'
                : 'border-white text-white'
            } transition-colors duration-300`}
            onMouseEnter={() => setHoveredItem('contact')}
            onMouseLeave={() => setHoveredItem(null)}
            onClick={() => navigate('/contact')}
          >
            CONTACT
          </a>
        </div>

      
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm mt-50 ">
          <div className="flex items-center mb-2 sm:mb-0">
            <span className="mr-2">🌐</span> MONTREAL_13:16:14
          </div>

          <div className="flex flex-col sm:flex-row sm:space-x-4 text-center sm:text-left mb-2 sm:mb-0">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`block ${
                  hoveredItem === `nav-${index}` ? 'text[#D3FD50]' : 'text-white'
                } hover:text-[#D3FD50] transition-colors duration-300 py-1 sm:py-0`}
                onMouseEnter={() => setHoveredItem(`nav-${index}`)}
                onMouseLeave={() => setHoveredItem(null)}
                onClick={() => console.log(`${link.name} clicked!`)}
              >
                {link.name}
              </a>
            ))}
          </div>

          <a
            href="#"
            className={`block ${
              hoveredItem === 'retour-haut' ? 'text-[#D3FD50]' : 'text-white'
            } hover:text-[#D3FD50] transition-colors duration-300`}
            onMouseEnter={() => setHoveredItem('retour-haut')}
            onMouseLeave={() => setHoveredItem(null)}
           
          >
            RETOUR EN HAUT
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
