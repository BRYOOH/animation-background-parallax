import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const Intro = () => {
  const container = useRef();
  const { scrollYProgress} = useScroll({
    target:container,
    offset:["start start","end start"]
  });

  const y = useTransform(scrollYProgress,[0,1],["0vh","150vh"]);

  return (
    <div className="h-screen overflow-hidden">
      <motion.div style={{y}} className='h-full'>
      <img src='/background.jpg' alt="" fill className="object-cover w-full h-full" />
      </motion.div>
    </div>
  )
}

export default Intro