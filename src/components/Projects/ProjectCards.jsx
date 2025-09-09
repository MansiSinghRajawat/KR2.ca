import React from 'react'

const ProjectCards = (props) => {
    return (
        <>
            <div className='group relative w-full md:w-1/2 h-[300px] md:h-full hover:rounded-[60px] transition-all rounded-none overflow-hidden'>
                <img className='h-full w-full object-cover' src={props.image1} alt="" />
                <div className='opacity-0 group-hover:opacity-100 transition-all absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/10 p-4'>
                    <h2 className='uppercase text-xl md:text-2xl lg:text-6xl font-[font2] border-2 px-2 pt-1 md:px-4 md:pt-2 text-white border-white rounded-full text-center'>Voir le projet</h2>
                </div>
            </div>
            <div className='group relative w-full md:w-1/2 h-[300px] md:h-full hover:rounded-[60px] transition-all rounded-none overflow-hidden'>
                <img className='h-full w-full object-cover' src={props.image2} alt="" />
                <div className='opacity-0 group-hover:opacity-100 transition-all absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/10 p-4'>
                    <h2 className='uppercase text-xl md:text-2xl lg:text-6xl font-[font2] border-2 px-2 pt-1 md:px-4 md:pt-2 text-white border-white rounded-full text-center'>Voir le projet</h2>
                </div>
            </div>
        </>
    )
}

export default ProjectCards