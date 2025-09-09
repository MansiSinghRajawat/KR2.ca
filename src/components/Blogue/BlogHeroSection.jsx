import React, { useRef } from "react";
const BlogHeroSection = () => {

  const toutRef = useRef(null);
  const techRef = useRef(null);
  const conseilRef = useRef(null);

  return (
    <>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-0">
        <div className="text-black mt-30 ml-10 md:mt-15 md:ml-40 flex items-center gap-2">
          <div className="w-3 h-3 bg-black rounded-full mb-0.5"></div>
          <p className="font-[font2] text-xl">Blogue</p>
        </div>
        <div className="text-black flex flex-col sm:flex-row items-start sm:items-center  mt-4 ml-10 md:mt-96 text-2xl">
          <p className="font-medium">Catégories:</p>

          <div className="flex flex-row gap-2 flex-wrap">

            <div
              onMouseEnter={() => {
                toutRef.current.style.height = '100%'
              }}
              onMouseLeave={() => {
                toutRef.current.style.height = '0%'
              }}
              className='ml-2 mr-0.5 bg-black relative'>

              <div ref={toutRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>

              <div className='relative h-full  flex justify-center items-end '>
                <div className="text-xl  text-white font-[font2] px-2">Tout</div>
              </div>
            </div>
            <div
              onMouseEnter={() => {
                techRef.current.style.height = '100%'
              }}
              onMouseLeave={() => {
                techRef.current.style.height = '0%'
              }}
              className=' bg-[#ccc] text-black relative'>

              <div ref={techRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>

              <div className='relative h-full  flex justify-center items-end '>
                <div className="text-xl  text-black font-[font2] px-2">Tech & IA</div>
              </div>

            </div>
            <div
              onMouseEnter={() => {
                conseilRef.current.style.height = '100%'
              }}
              onMouseLeave={() => {
                conseilRef.current.style.height = '0%'
              }}
              className='ml-0.5 mr-2 bg-[#ccc] text-black relative'>

              <div ref={conseilRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>

              <div className='relative h-full  flex justify-center items-end '>
                <div className="text-xl  text-black font-[font2] px-2">Conseil</div>
              </div>

            </div>
          </div>
        </div>

      </div>
      <div className="h-[1px] w-full bg-black mt-4"></div>
    </>
  );
};

export default BlogHeroSection;
