import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
// import { Typewriter } from "react-simple-typewriter";
import Typewriter from 'typewriter-effect';


const HeroText = () => {
  return (
    <div className="flex flex-col gap-4 h-full justify-center md:text-left sm:text-center">
      <motion.h2
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="lg:text-2xl sm:text-xl  uppercase text-Lightgreen "
      >
        Administrative Professional, 
      </motion.h2>
      <motion.h1
        variants={fadeIn("right", 0.4)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="md:text-[2.8rem] lg:text-6xl sm:text-4xl text-white font-bold uppercase"
      >
         CHIOMA SYLVIA <br className="sm:hidden md:block" />
         IWUCHUKWU
      </motion.h1>
      <motion.p
        variants={fadeIn("up", 0.6)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="text-lg mt-4"
      ><div className="text-d"> 
      A Passionate 
      <span style={{color:"limegreen"}}>
      <Typewriter 
  options={{
    strings: ['Administrative Professional, Graphic designer and Virtual Assistance with more than 5 years of experience.'],
    autoStart: true,
    loop: true,
    
  }}
  />
          </span>
        </div>
      </motion.p>
    </div>
  );
};

export default HeroText;
// import React from 'react'
// 
// const HeroText = () => {
//   return (
//     <span style={{color:"red"}}>

//     </span>
//   )
// }

// export default HeroText
