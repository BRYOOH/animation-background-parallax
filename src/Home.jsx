import React, { useRef } from 'react'
import { motion,useScroll,useTransform } from 'framer-motion'

const Home = () => {

    const container = useRef(null);
    const {scrollYProgress} = useScroll({
        target:container,
        offset:["start end","end start"] 
    });

    const y = useTransform(scrollYProgress,[0,1],["-20%","20%"]); 

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden"  ref={container}>
      <div className="relative flex items-center justify-between flex-col h-full w-full z-10 p-20 mix-blend-difference">
        <h1 className=" text-[5vw] mix-blend-difference uppercase text-white/70">Introduction</h1>
        <p className="text-[3vw] text-center line-clamp-2 mix-blend-difference text-white/50">This is a simple React application that demonstrates how to create a background parallax effect with lenis scroll</p>
      </div>

      <div className="absolute top-[-10vh] h-[120vh] -z-20 w-full left-0">
        <motion.div className="relative h-full w-full" style={{y}}>
          <img src="/pexel.jpg" alt="" fill className="object-cover w-full h-full"/>
        </motion.div>
      </div>
    </div>
  )
}

export default Home