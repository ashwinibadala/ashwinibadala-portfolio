"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaCamera,
  FaLightbulb,
  FaGlobe,
  FaRobot,
  FaHeart,
} from "react-icons/fa";


type Props = {
  isOpen: boolean;
  onClose: () => void;
};



const inspirations = [

{
icon:<FaCamera size={28}/>,
title:"Creative Expression",
description:
"Exploring visual storytelling, photography, design, and ways to turn ideas into meaningful experiences."
},


{
icon:<FaRobot size={28}/>,
title:"Future Technology",
description:
"Curious about Artificial Intelligence, emerging technologies, and how innovation can shape the future."
},


{
icon:<FaLightbulb size={28}/>,
title:"Learning & Experimentation",
description:
"Always experimenting with new tools, frameworks, and ideas beyond my comfort zone."
},


{
icon:<FaGlobe size={28}/>,
title:"Exploring The World",
description:
"Finding inspiration through nature, cultures, experiences, and different perspectives."
}

];



const curiosity = [

"AI Agents & Intelligent Systems",

"Generative AI Applications",

"Creative Coding",

"Emerging Developer Tools",

"Building Meaningful Products"

];




export default function ExplorePage({

isOpen,

onClose

}:Props){



return (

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
duration:0.9
}}

className="
fixed
inset-0
z-[999]
overflow-y-auto
"

>


{/* Background */}


<div

className="
absolute
inset-0
min-h-full
bg-cover
bg-center
bg-no-repeat
"

style={{

backgroundImage:

"url('/images/Explore.jpg')"

}}

/>





{/* Overlay */}


<div

className="
absolute
inset-0
min-h-full
bg-black/60
backdrop-blur-sm
"

/>







<div

className="
relative
z-10
min-h-screen
px-8
md:px-24
py-20
text-white
"

>





{/* Back */}


<motion.button

initial={{

opacity:0,

x:-20

}}

animate={{

opacity:1,

x:0

}}

transition={{

delay:0.2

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

opacity:0,

y:80

}}


animate={{

opacity:1,

y:0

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


EXPLORE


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


Beyond code and technology — exploring creativity,
curiosity, experiences, and ideas that shape the person
behind the engineer.

</motion.p>









{/* Inspiration Cards */}



<div

className="
grid
md:grid-cols-2
gap-8
mt-16
"


>


{

inspirations.map((item,index)=>(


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
hover:border-cyan-400
transition
"


>



<div className="
text-cyan-300
">

{item.icon}

</div>



<h2

className="
text-2xl
font-semibold
mt-6
"

>

{item.title}

</h2>



<p

className="
mt-4
text-gray-300
leading-7
"

>

{item.description}

</p>



</motion.div>


))


}


</div>









{/* Curiosity Section */}



<motion.div


initial={{

opacity:0,

y:40

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:1.2

}}



className="
mt-16
max-w-4xl
bg-white/10
border
border-white/20
backdrop-blur-xl
rounded-3xl
p-8
"


>


<h2

className="
text-3xl
font-semibold
"

>


Currently Curious About

</h2>





<div

className="
mt-6
space-y-3
text-gray-300
"

>


{

curiosity.map((item,index)=>(


<p key={index}>

→ {item}

</p>


))


}


</div>



</motion.div>









{/* Quote */}



<motion.div


initial={{

opacity:0

}}


animate={{

opacity:1

}}


transition={{

delay:1.5

}}


className="
mt-16
max-w-4xl
text-3xl
italic
text-gray-200
"

>


" I don't just want to write code.
I want to create experiences that make people feel something. "


</motion.div>





</div>




</motion.div>


)

}


</AnimatePresence>

);

}