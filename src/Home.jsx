import React, { useRef } from 'react'
import { motion,useScroll,useTransform } from 'framer-motion'

const Home = () => {

    const container = useRef(null);// What is the difference with const{container} = useRef();
    const {scrollYProgress} = useScroll({
        target:container,
        offset:["start end","end start"] 
    });

    const y = useTransform(scrollYProgress,[0,1],["-10vh","10vh"]); //Explain what the 10vh value represent;

  return (
    <div className="relative h-screen "  ref={container}>
      <div className="flex items-center justify-center flex-col h-full w-full">
        <h1 className="text-blue-500 text-3xl">Introduction</h1>
        <p className="text-base line-clamp-2">This is a simple React application that demonstrates how to create a basic structure for a web page. It includes a the content of the page.</p>
      </div>

      <div className="absolute top-[-10vh] h-screen -z-10 w-screen left-0 overflow-hidden">
        <motion.div className="relative w-full h-full" style={{y}}>
          <img src="/thumb.jpg" alt="" className="object-cover h-full"/>
          <div className="absolute inset-0 bg-black/50 -z-10"></div>
        </motion.div>
      </div>
    </div>
  )
}

export default Home