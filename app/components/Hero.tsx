"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import ConnectOverlay from "./ConnectPage";
import AboutPage from "./AboutPage";
import ExperiencePage from "./ExperiencePage";
import ResearchPage from "./ResearchPage";
import TechnologiesPage from "./TechnologiesPage";
import ExplorePage from "./ExplorePage";
const letters = [
  {
    letter: "C",
    name: "Connect",
  },
  {
    letter: "R",
    name: "Research",
  },
  {
    letter: "E",
    name: "Experience",
  },
  {
    letter: "A",
    name: "About",
  },
  {
    letter: "T",
    name: "Technologies",
  },
  {
    letter: "E",
    name: "Explore",
  },
];


export default function Hero() {

  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isExperienceOpen, setIsExperienceOpen] = useState(false);
const [isResearchOpen,setIsResearchOpen] = useState(false);
const [isTechnologiesOpen,setIsTechnologiesOpen] = useState(false);
const [isExploreOpen,setIsExploreOpen] = useState(false);
  const isOverlayOpen =
isConnectOpen ||
isAboutOpen ||
isExperienceOpen ||
isResearchOpen ||
isTechnologiesOpen ||
isExploreOpen;



  return (

<section

className="
min-h-screen
relative
flex
items-center
justify-center
overflow-visible
text-white
"

>


{/* Background */}

<motion.div

className="
absolute
inset-0
bg-cover
bg-center
"

animate={{

scale: isOverlayOpen ? 1.08 : 1,

filter: isOverlayOpen
? "blur(12px)"
: "blur(0px)",

}}

transition={{

duration:0.8,

}}

style={{

backgroundImage:
"url('/images/background.jpg')",

}}

/>





{/* Background Dark Overlay */}

<motion.div

className="
absolute
inset-0
"

animate={{

backgroundColor:

isOverlayOpen

? "rgba(0,0,0,0.65)"

: "rgba(0,0,0,0.5)",

}}

transition={{

duration:0.8,

}}

/>






{/* Hero Content */}

<AnimatePresence>

{

!isOverlayOpen && (

<motion.div

initial={{

opacity:0,

y:30,

}}

animate={{

opacity:1,

y:0,

}}

exit={{

opacity:0,

y:-30,

}}

transition={{

duration:0.6,

}}

className="
relative
z-10
text-center
px-10
max-w-5xl
"

>




{/* CREATE */}

<motion.div

initial={{

opacity:0,

y:40,

}}

animate={{

opacity:1,

y:0,

}}

transition={{

duration:1,

}}

className="
text-7xl
md:text-8xl
font-bold
tracking-widest
"

>


{

letters.map((item,index)=>(


<motion.span

key={index}

whileHover={{

scale:1.3,

color:"#24afe7",

}}

transition={{

type:"spring",

stiffness:300,

}}


onClick={()=>{


if(item.name==="Connect"){

setIsConnectOpen(true);

}


if(item.name==="Experience"){

setIsExperienceOpen(true);

}
if(item.name==="Research"){

setIsResearchOpen(true);

}
if(item.name==="Technologies"){

setIsTechnologiesOpen(true);

}
if(item.name==="Explore"){

setIsExploreOpen(true);

}

if(item.name==="About"){

setIsAboutOpen(true);


}


}}


className="
inline-block
cursor-pointer
mx-2
"

>

{item.letter}

</motion.span>


))

}


</motion.div>







{/* Name */}

<motion.h1

initial={{

opacity:0,

}}

animate={{

opacity:1,

}}

transition={{

delay:0.8,

duration:1,

}}

className="
text-4xl
md:text-5xl
mt-10
font-semibold
"

>

I'm Ashwini Badala

</motion.h1>







{/* Role */}

<motion.p

initial={{

opacity:0,

}}

animate={{

opacity:1,

}}

transition={{

delay:1,

duration:1,

}}

className="
text-xl
mt-5
text-gray-300
"

>

AI / ML Engineer | Generative AI Developer

</motion.p>








{/* Tagline */}

<motion.p

initial={{

opacity:0,

}}

animate={{

opacity:1,

}}

transition={{

delay:1.2,

duration:1,

}}

className="
mt-6
text-lg
text-gray-300
italic
"

>

Hello! Welcome to my world!

</motion.p>





</motion.div>

)

}

</AnimatePresence>







{/* Sections */}


<ConnectOverlay

isOpen={isConnectOpen}

onClose={()=>setIsConnectOpen(false)}

/>



<AboutPage

isOpen={isAboutOpen}

onClose={()=>setIsAboutOpen(false)}

/>



<ExperiencePage

isOpen={isExperienceOpen}

onClose={()=>setIsExperienceOpen(false)}

/>

<ResearchPage

isOpen={isResearchOpen}

onClose={()=>setIsResearchOpen(false)}

/>

<TechnologiesPage

isOpen={isTechnologiesOpen}

onClose={()=>setIsTechnologiesOpen(false)}

/>
<ExplorePage

isOpen={isExploreOpen}

onClose={()=>setIsExploreOpen(false)}

/>
</section>


);

}