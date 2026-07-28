"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FaArrowLeft, FaBrain, FaCode, FaLightbulb, FaRocket } from "react-icons/fa";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const passions = [
  {
    icon: <FaBrain size={28}/>,
    title: "Artificial Intelligence",
    text: "Exploring intelligent systems, Generative AI, and machine learning solutions."
  },
  {
    icon: <FaCode size={28}/>,
    title: "Software Engineering",
    text: "Building scalable applications with clean architecture and meaningful user experiences."
  },
  {
    icon: <FaLightbulb size={28}/>,
    title: "Creative Thinking",
    text: "Turning ideas into innovative solutions through curiosity and experimentation."
  },
  {
    icon: <FaRocket size={28}/>,
    title: "Continuous Growth",
    text: "Always learning, exploring new technologies, and challenging myself."
  }
];


export default function AboutPage({isOpen,onClose}:Props){

return(

<AnimatePresence>

{
isOpen && (

<motion.div

initial={{
opacity:0,
scale:1.08,
filter:"blur(15px)"
}}

animate={{
opacity:1,
scale:1,
filter:"blur(0px)"
}}

exit={{
opacity:0,
scale:1.08,
filter:"blur(15px)"
}}

transition={{
duration:0.8
}}

className="absolute inset-0 z-[100] overflow-y-auto"

>
 {/* Background */}

          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/connect-bg.jpg')",
            }}
          />


{/* Overlay */}

<div className="absolute inset-0 bg-black/60 backdrop-blur-sm"/>



<div className="
relative
z-10
min-h-screen
px-8
md:px-24
py-20
text-white
">


{/* Back */}

<motion.button

initial={{
opacity:0
}}

animate={{
opacity:1
}}

onClick={onClose}

className="
flex
items-center
gap-3
text-lg
hover:text-cyan-300
transition
"

>

<FaArrowLeft/>

Back to CREATE

</motion.button>




{/* Heading */}

<motion.h1

initial={{
y:80,
opacity:0
}}

animate={{
y:0,
opacity:1
}}

transition={{
duration:0.8
}}

className="
text-7xl
md:text-8xl
font-black
tracking-[0.35em]
mt-16
"

>

ABOUT

</motion.h1>




<motion.p

initial={{
opacity:0
}}

animate={{
opacity:1
}}

transition={{
delay:0.4
}}

className="
max-w-4xl
mt-8
text-xl
leading-9
text-gray-200
"

>

I am Ashwini Badala, an AI and Software Engineer passionate about
building intelligent systems, creating meaningful applications,
and exploring the intersection between technology and human creativity.

</motion.p>




{/* Cards */}

<div className="
grid
md:grid-cols-2
gap-8
mt-16
">


{
passions.map((item,index)=>(


<motion.div

key={item.title}

initial={{
opacity:0,
y:50
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:0.6 + index*0.15
}}

whileHover={{
scale:1.05,
y:-8
}}

className="
bg-white/10
border
border-white/20
backdrop-blur-xl
rounded-3xl
p-8
"

>

<div className="text-cyan-300">

{item.icon}

</div>


<h2 className="
text-2xl
font-semibold
mt-5
">

{item.title}

</h2>


<p className="
mt-3
text-gray-300
leading-7
">

{item.text}

</p>


</motion.div>


))

}


</div>


</div>


</motion.div>

)

}

</AnimatePresence>

)

}