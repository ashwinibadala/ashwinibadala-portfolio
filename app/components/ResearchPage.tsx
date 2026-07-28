"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaBrain,
  FaRobot,
  FaDatabase,
  FaLightbulb,
} from "react-icons/fa";


type Props = {
  isOpen: boolean;
  onClose: () => void;
};



const researchAreas = [

{
icon:<FaBrain size={28}/>,
title:"Generative AI",
description:
"Exploring Large Language Models, prompt engineering, Retrieval-Augmented Generation (RAG), AI agents, and intelligent applications."
},


{
icon:<FaRobot size={28}/>,
title:"Machine Learning",
description:
"Experimenting with machine learning concepts, predictive models, data-driven solutions, and intelligent decision systems."
},


{
icon:<FaDatabase size={28}/>,
title:"AI Systems & Data",
description:
"Building applications that combine data, APIs, databases, and AI models to create meaningful user experiences."
},


{
icon:<FaLightbulb size={28}/>,
title:"Future Exploration",
description:
"Continuously exploring emerging technologies, responsible AI, automation, and the future of human-AI collaboration."
}

];



const explorations = [

"Large Language Model Applications",

"AI Agents & Automation",

"Retrieval-Augmented Generation (RAG)",

"Multimodal AI Systems",

"Responsible AI Development"

];




export default function ResearchPage({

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
bg-cover
bg-center
"

style={{

backgroundImage:

"url('/images/connect-bg.jpg')"

}}

/>




{/* Overlay */}


<div

className="
absolute
inset-0
bg-black/60
backdrop-blur-sm
"

/>






{/* Content */}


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




{/* Back Button */}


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







{/* Title */}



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


RESEARCH


</motion.h1>







{/* Description */}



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


Exploring artificial intelligence, emerging technologies,
and ideas that transform imagination into intelligent solutions.

</motion.p>








{/* Research Cards */}



<div

className="
grid
md:grid-cols-2
gap-8
mt-16
"

>



{

researchAreas.map((item,index)=>(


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









{/* Current Exploration */}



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
bg-white/10
border
border-white/20
rounded-3xl
p-8
backdrop-blur-xl
max-w-4xl
"


>


<h2

className="
text-3xl
font-semibold
"

>

Currently Exploring

</h2>



<div

className="
mt-6
space-y-3
text-gray-300
"

>


{

explorations.map((item,index)=>(


<p key={index}>

→ {item}

</p>


))


}


</div>


</motion.div>





</div>



</motion.div>


)

}


</AnimatePresence>

);


}