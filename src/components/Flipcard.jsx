import React from 'react'
const Flipcard = () => {
    // some custom  classes are define in index.css 
    return (
        // <div className="flex justify-center items-center h-screen">
        //     <div className=" perspective w-full h-48 flex justify-around items-center">
        //         <div className="relative  w-[200px] h-full duration-700 transform-style-preserve-3d cursor-pointer  hover:rotate-y-180 hover:scale-105">
        //             {/* Front Side */}
        //             <div className="absolute w-full h-full bg-blue-500 text-white rounded-xl shadow-xl flex justify-center items-center backface-hidden">
        //                 <h1 className="text-2xl font-bold">Front Side</h1>
        //             </div>
        //             {/* Back Side */}
        //             <div className="absolute w-full h-full bg-pink-500 text-white rounded-xl shadow-xl flex justify-center items-center rotate-y-180 backface-hidden">
        //                 <h1 className="text-2xl font-bold">Back Side</h1>
        //             </div>
        //         </div>

        //     </div>
        // </div>



        // ANOTHER ANIMATION
        <div className="flex flex-col justify-center items-center h-screen bg-black">

            {/* Link */}
            <div className="px-6 py-2 bg-gray-900 text-white rounded-full border border-white/40 text-sm mb-2 shadow-lg">
                https://propertyweb.netlify.app/
            </div>

            {/* Laser Line (Sharp bottom → Fade top) */}
            <div
                className="
          w-[1px] 
          animate-dropLine
          bg-gradient-to-t 
          from-cyan-400 
          via-cyan-300/40 
          to-transparent 
          shadow-[0_0_12px_#22d3ee]
        "
            ></div>

        </div>
    )
}

export default Flipcard
