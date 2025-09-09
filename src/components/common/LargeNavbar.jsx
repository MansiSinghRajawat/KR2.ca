import React, { useRef, useContext } from 'react'
import { useNavigate } from "react-router-dom";
import { NavbarColorContext, NavbarContext } from '../Context/NavContext'

const LargeNavbar = () => {
    const navigate = useNavigate();
    const menuRef = useRef(null)
    const angenceRef = useRef(null)
    const projectRef = useRef(null)

    const [navOpen, setNavOpen] = useContext(NavbarContext)
    return (
        <div>
            <div className='z-40 flex fixed top-0 w-full items-start justify-between'>
                <div className='p-3 cursor-pointer' onClick={() => navigate("/")}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="103" height="44" viewBox="0 0 103 44">
                        <path fill={"black"} fillRule="evenodd" d="M35.1441047,8.4486911 L58.6905011,8.4486911 L58.6905011,-1.3094819e-14 L35.1441047,-1.3094819e-14 L35.1441047,8.4486911 Z M20.0019577,0.000230366492 L8.83414254,25.3433089 L18.4876971,25.3433089 L29.5733875,0.000230366492 L20.0019577,0.000230366492 Z M72.5255345,0.000691099476 L72.5255345,8.44846073 L94.3991559,8.44846073 L94.3991559,16.8932356 L72.5275991,16.8932356 L72.5275991,19.5237906 L72.5255345,19.5237906 L72.5255345,43.9274346 L102.80937,43.9274346 L102.80937,35.4798953 L80.9357483,35.4798953 L80.9357483,25.3437696 L94.3996147,25.3428482 L94.3996147,16.8953089 L102.80937,16.8953089 L102.80937,0.000691099476 L72.5255345,0.000691099476 Z M-1.30398043e-14,43.9278953 L8.78642762,43.9278953 L8.78642762,0.0057591623 L-1.30398043e-14,0.0057591623 L-1.30398043e-14,43.9278953 Z M58.6849955,8.4486911 L43.1186904,43.9274346 L52.3166592,43.9274346 L67.9877996,8.4486911 L58.6849955,8.4486911 Z M18.4688864,25.3437696 L26.7045278,43.9278953 L36.2761871,43.9278953 L28.1676325,25.3375497 L18.4688864,25.3437696 Z"></path>
                    </svg>
                </div>
                {!navOpen && (
                    <div className='flex flex-row'>

                        <div
                            onClick={() => navigate("/projects")}
                            onMouseEnter={() => {
                                projectRef.current.style.height = '100%'
                            }}
                            onMouseLeave={() => {
                                projectRef.current.style.height = '0%'
                            }}
                            className='hidden md:block h-12 w-lg bg-black relative cursor-pointer'
                        >
                            <div ref={projectRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>
                            <div className='relative h-full px-8 flex flex-col justify-center items-start'>
                                <div className="text-xl uppercase text-white font-[font2] whitespace-nowrap">Projets(16)</div>
                            </div>
                        </div>

                        <div
                            onClick={() => navigate("/agence")}
                            onMouseEnter={() => {
                                angenceRef.current.style.height = '100%'
                            }}
                            onMouseLeave={() => {
                                angenceRef.current.style.height = '0%'
                            }}
                            className='hidden md:block h-24 w-1/2 bg-black relative cursor-pointer'
                        >
                            <div ref={angenceRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>
                            <div className='relative h-full px-8 flex flex-col justify-end items-start'>
                                <div className="text-xl uppercase text-white font-[font2] whitespace-nowrap">Agence</div>
                            </div>
                        </div>


                        <div
                            onClick={() => {
                                setNavOpen(true)
                            }}
                            onMouseEnter={() => {
                                if (menuRef.current) menuRef.current.style.height = '100%'
                            }}
                            onMouseLeave={() => {
                                if (menuRef.current) menuRef.current.style.height = '0%'
                            }}
                            className='h-12 w-20 md:w-96 md:h-35 bg-black relative cursor-pointer'
                        >
                            <div ref={menuRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>
                            <div className='relative h-full px-4 flex flex-col justify-end items-start gap-1.5'>
                                <div className="w-10 h-0.5 bg-white"></div>
                                <div className="w-5 h-0.5 bg-white"></div>
                                <div className="text-xl uppercase text-white font-[font2]">menu</div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default LargeNavbar;