import React from 'react'
import {motion} from 'framer-motion'

const Card = ({data,containerRef}) => {

  return (
    <motion.div drag dragConstraints={containerRef}  dragElastic={0.2} 
    dragTransition={{ bounceStiffness: 300, bounceDamping: 20 }}
    className=' h-fit min-w-64 max-w-80 bg-white bg-opacity-[7%] flex flex-col justify-start backdrop-blur-sm rounded-3xl overflow-hidden  '>
       
        <div className='flex justify-between items-center gap-4 p-4 border-b-[1px] border-zinc-600  '>
           
        <div className='part1 flex items-center gap-3 '>
           <i className="ri-article-fill text-white text-xl "></i>
           <h2 className='text-white flex-shrink-0 text-sm font-semibold capitalize'>  {data.title.length > 30 ? `${data.title.slice(0,34)} ...` : data.title} </h2>
        </div>

        <span className={`h-2 w-2 shrink-0   rounded-full ${data.isClose?"shadow-[0_0_0.7em_#1153ed] bg-sky-600":"shadow-[0_0_0.7em_#21e64f] bg-green-500" }   `} >
        </span>
        
        </div>
        
        <div className='pt-3 px-3 pb-6'> 
           <p className='desc text-gray-300 mt-2 capitalize p-2'>
             {data.desc}
           </p>
        </div>

        <div className="tag-dets  text-white flex justify-between  items-center w-full pb-4 px-5  ">
           <h1 className='capitalize tracking-tight'>{data.size}</h1>
           {data.isClose?(<i className="ri-file-download-fill text-xl "></i>):<i class="ri-file-upload-fill text-xl"></i> }
           
           
        </div>

        <div className={`tag-dets bottom-0 text-white flex justify-center items-center  ${data.isClose? "bg-sky-600":"bg-green-600"} w-full py-3 px-5 `} >
           <h1 className='capitalize tracking-tight text-center'>{data.isClose? "download Now": "Upload"}</h1>
        </div>
    </motion.div>
  )
}

export default Card