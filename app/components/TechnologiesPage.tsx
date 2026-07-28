"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaPython,
  FaJava,
  FaReact,
  FaDatabase,
  FaCloud,
  FaBrain,
  FaDocker,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiSpringboot,
  SiFastapi,
  SiKubernetes,
  SiTerraform,
  SiGooglecloud,
  SiMongodb,
  SiPostgresql,
  SiJavascript,
  SiTypescript,
} from "react-icons/si";



type Props = {
  isOpen:boolean;
  onClose:()=>void;
};



const technologies = [

{
icon:<FaPython size={35}/>,
name:"Python",
category:"AI / Backend"
},

{
icon:<FaJava size={35}/>,
name:"Java",
category:"Backend Engineering"
},

{
icon:<FaReact size={35}/>,
name:"React",
category:"Frontend"
},

{
icon:<SiNextdotjs size={35}/>,
name:"Next.js",
category:"Frontend Framework"
},

{
icon:<SiTypescript size={35}/>,
name:"TypeScript",
category:"Programming"
},

{
icon:<SiSpringboot size={35}/>,
name:"Spring Boot",
category:"Backend"
},

{
icon:<SiFastapi size={35}/>,
name:"FastAPI",
category:"AI APIs"
},

{
icon:<FaBrain size={35}/>,
name:"Generative AI",
category:"Artificial Intelligence"
},

{
icon:<FaDatabase size={35}/>,
name:"SQL / NoSQL",
category:"Databases"
},

{
icon:<SiMongodb size={35}/>,
name:"MongoDB",
category:"Database"
},

{
icon:<SiPostgresql size={35}/>,
name:"PostgreSQL",
category:"Database"
},

{
icon:<FaDocker size={35}/>,
name:"Docker",
category:"DevOps"
},

{
icon:<SiKubernetes size={35}/>,
name:"Kubernetes",
category:"Cloud"
},

{
icon:<SiTerraform size={35}/>,
name:"Terraform",
category:"Infrastructure"
},


{
icon:<SiGooglecloud size={35}/>,
name:"Google Cloud",
category:"Cloud"
},

];



export default function TechnologiesPage({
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




<button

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

</button>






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
duration:.8
}}

className="
text-7xl
md:text-8xl
font-black
tracking-[0.35em]
mt-16
"

>

TECHNOLOGIES

</motion.h1>







<motion.p

initial={{
opacity:0
}}

animate={{
opacity:1
}}

transition={{
delay:.4
}}

className="
max-w-4xl
mt-8
text-xl
leading-9
text-gray-200
"

>

A collection of technologies I use to design,
develop, and bring intelligent solutions to life.

</motion.p>







<div

className="
grid
sm:grid-cols-2
lg:grid-cols-4
gap-6
mt-16
"

>


{

technologies.map((tech,index)=>(


<motion.div


key={tech.name}


initial={{

opacity:0,

y:50

}}


animate={{

opacity:1,

y:0

}}


transition={{

delay:0.5 + index*0.05

}}


whileHover={{

scale:1.08,

y:-10

}}



className="
bg-white/10
border
border-white/20
rounded-3xl
p-6
backdrop-blur-xl
hover:border-cyan-400
transition
"


>



<div className="
text-cyan-300
">

{tech.icon}

</div>



<h2 className="
text-xl
font-semibold
mt-5
">

{tech.name}

</h2>



<p className="
text-gray-300
mt-2
">

{tech.category}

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

);

}