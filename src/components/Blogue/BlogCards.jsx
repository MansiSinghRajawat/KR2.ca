// // import React from 'react'
// // import Card from '@mui/material/Card';
// // import CardActions from '@mui/material/CardActions';
// // import CardContent from '@mui/material/CardContent';
// // import CardMedia from '@mui/material/CardMedia';
// // import Button from '@mui/material/Button';
// // import Typography from '@mui/material/Typography';

// // const BlogCards = () => {
// //   return (
// //     <>
// //     <div className='flex gap-3.5 '>
        
// //      <Card sx={{ maxWidth: 750 }}>
// //       <CardMedia
// //         component="img"
// //         alt="Drake and Will Ferrell high-fiving"
// //         height="600"
// //         image="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif"
// //         sx={{borderRadius: '50px'}}
// //       />
// //       <CardContent>
// //         <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
// //           9 mai 2025
// //         </Typography>
// //         <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold', lineHeight: '1.2' }}>
// //           CONSEIL & RELATION CLIENT: UN DUO QUI NE SE BRIEFE PAS, QUI SE CONSTRUIT
// //         </Typography>
// //         <Button variant="outlined" size="small" sx={{ marginTop: '1rem', borderRadius: '4px', borderColor: 'black', color: 'black' }}>
// //           Conseil
// //         </Button>
// //       </CardContent>
// //     </Card>
// //      <Card sx={{ maxWidth: 750 }}>
// //       <CardMedia
// //         component="img"
// //         alt="Drake and Will Ferrell high-fiving"
// //         height="400"
// //         image="https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif"
// //       />
// //       <CardContent>
// //         <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem', marginBottom: '0.5rem' }}>
// //           9 mai 2025
// //         </Typography>
// //         <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: 'bold', lineHeight: '1.2' }}>
// //           CONSEIL & RELATION CLIENT: UN DUO QUI NE SE BRIEFE PAS, QUI SE CONSTRUIT
// //         </Typography>
// //         <Button variant="outlined" size="small" sx={{ marginTop: '1rem', borderRadius: '4px', borderColor: 'black', color: 'black' }}>
// //           Conseil
// //         </Button>
// //       </CardContent>
// //     </Card>
// //     </div>
// //      </>
// //   )
// // }

// // export default BlogCards

// import { div } from 'framer-motion/client';
// import React,{useRef} from 'react';

// const BlogCards = () => {
//     const cardTechRef=useRef(null)
//     const cardRef=useRef(null)
//   return (
//     <div className='flex '>
//     <div className="max-w-sm mx-auto bg-white rounded-lg shadow-lg overflow-hidden md:max-w-md lg:max-w-lg xl:max-w-xl">
      
//       <div className="relative">
//         <img
//           className="w-[750px] h-auto object-cover"
//           src='https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif'
//           alt="Two men dancing happily"
//         />
//       </div>

//       <div className="flex items-center p-4 gap-1.5 text-black text-sm">
//        <div className='w-3 h-3 rounded-full bg-black'></div>
//         <span className='font-medium'>9 mai 2025</span>
//       </div>

//       <div className="p-4 pt-0 text-black hover:underline">
//         <h2 className=" font-[font2] text-xl md:text-3xl font-bold leading-tight">
//           CONSEIL & RELATION CLIENT:<br/> UN DUO QUI NE SE BRIEFE<br/> PAS, QUI SE CONSTRUIT
//         </h2>
//       </div>

     
//        <div
//           onMouseEnter={() => {
//             cardTechRef.current.style.height = '100%' 
//           }}
//           onMouseLeave={() => {
//             cardTechRef.current.style.height = '0%'
//           }}
//           className='w-40 mx-3 bg-[#ccc] text-black relative'>

//           <div ref={cardTechRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>
        
//            <div className='relative h-full  flex justify-center items-end '>
//             <div className="text-xl  text-black font-[font2] px-2">Tech & IA</div>
//           </div>
         
//         </div>
//     </div>
//     <div className="max-w-sm mx-auto bg-white rounded-lg shadow-lg overflow-hidden md:max-w-md lg:max-w-lg xl:max-w-xl">
      
//       <div className="relative">
//         <img
//           className="w-[750px] h-auto object-cover"
//           src='https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif'
//           alt="Two men dancing happily"
//         />
//       </div>

//       <div className="flex items-center p-4 gap-1.5 text-black text-sm">
//        <div className='w-3 h-3 rounded-full bg-black'></div>
//         <span className='font-medium'>9 mai 2025</span>
//       </div>

//       <div className="p-4 pt-0 text-black hover:underline">
//         <h2 className=" font-[font2] text-xl md:text-3xl font-bold leading-tight">
//           CONSEIL & RELATION CLIENT:<br/> UN DUO QUI NE SE BRIEFE<br/> PAS, QUI SE CONSTRUIT
//         </h2>
//       </div>

     
//        <div
//           onMouseEnter={() => {
//             cardTechRef.current.style.height = '100%' 
//           }}
//           onMouseLeave={() => {
//             cardTechRef.current.style.height = '0%'
//           }}
//           className='w-40 mx-3 bg-[#ccc] text-black relative'>

//           <div ref={cardTechRef} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all'></div>
        
//            <div className='relative h-full  flex justify-center items-end '>
//             <div className="text-xl  text-black font-[font2] px-2">Tech & IA</div>
//           </div>
         
//         </div>
//     </div>
//     </div>
//   );
// };

// export default BlogCards;

import React, { useRef } from 'react';

const BlogCards = () => {
    const cardTechRef1 = useRef(null);
    const cardTechRef2 = useRef(null);

    return (
        <div className='flex flex-col lg:flex-row justify-center items-center lg:items-start space-y-8 lg:space-y-0 lg:space-x-8 p-4'>
            {/* Card 1 */}
            <div className="max-w-4xl w-full bg-white rounded-lg  overflow-hidden flex flex-col">
                <div className="relative">
                    <img
                        className="w-full h-full md:h-[550px] object-cover rounded-[50px]"
                        src='https://k72.ca/uploads/blog/blogImg/ier.com-16107673482102220.gif'
                        alt="Two men giving each other a high five, one is Drake and the other is Will Ferrell"
                    />
                </div>

                <div className="flex items-center p-4 gap-1.5 text-black text-sm">
                    <div className='w-3 h-3 rounded-full bg-black'></div>
                    <span className='font-medium'>9 mai 2025</span>
                </div>

                <div className="p-4 pt-0 text-black hover:underline flex-grow">
                    <h2 className="font-[font2] text-xl md:text-4xl font-bold leading-tight">
                        CONSEIL & RELATION CLIENT:<br /> UN DUO QUI NE SE BRIEFE<br /> PAS, QUI SE CONSTRUIT
                    </h2>
                </div>

                <div
                    onMouseEnter={() => {
                        if (cardTechRef1.current) cardTechRef1.current.style.height = '100%';
                    }}
                    onMouseLeave={() => {
                        if (cardTechRef1.current) cardTechRef1.current.style.height = '0%';
                    }}
                    className='w-40 mx-3 mb-4 bg-[#ccc] text-black relative cursor-pointer'
                    style={{ height: '40px' }}
                >
                    <div ref={cardTechRef1} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all duration-300'></div>
                    <div className='relative h-full flex justify-center items-center'>
                        <div className="text-xl text-black font-[font2] px-2">Tech & IA</div>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl w-full bg-white rounded-lg overflow-hidden flex flex-col">
                <div className="relative">
                    <img
                        className="w-full h-auto object-cover rounded-[50px]"
                        src="https://k72.ca/uploads/blog/blogImg/50ff59cc0550df5b36543807a58db98c52e01a22274a317eafbfa5266941579b-1280x960.png"
                        alt="A modern, holographic interpretation of The Creation of Adam"
                    />
                </div>

                <div className="flex items-center p-4 gap-1.5 text-black text-sm">
                    <div className='w-3 h-3 rounded-full bg-black'></div>
                    <span className='font-medium'>9 mai 2025</span>
                </div>

                <div className="p-4 pt-0 text-black hover:underline flex-grow">
                    <h2 className="font-[font2] text-xl md:text-4xl font-bold leading-tight">
                        PUB PRÉDICTIVE: L'IA<br /> RÉVOLUTIONNE LE CIBLAGE
                    </h2>
                </div>

                <div
                    onMouseEnter={() => {
                        if (cardTechRef2.current) cardTechRef2.current.style.height = '100%';
                    }}
                    onMouseLeave={() => {
                        if (cardTechRef2.current) cardTechRef2.current.style.height = '0%';
                    }}
                    className='w-40 mx-3 mb-4 bg-[#ccc] text-black relative cursor-pointer'
                    style={{ height: '40px' }} // Set a fixed height for the tag
                >
                    <div ref={cardTechRef2} className='bg-[#D3FD50] absolute top-0 h-0 w-full transition-all duration-300'></div>
                    <div className='relative h-full flex justify-center items-center'>
                        <div className="text-xl text-black font-[font2] px-2">Conseil</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogCards;