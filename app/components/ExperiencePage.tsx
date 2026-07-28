"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowLeft,
  FaGraduationCap,
  FaBrain,
  FaLaptopCode,
  FaRocket,
} from "react-icons/fa";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};


const timeline = [
    
  {
    icon: <FaLaptopCode size={30} />,
    year: "Aug 2023 - May 2024",
    title: "Associate Software Engineer - AI Team",
    description:
      "Started as an intern and transitioned into a full-time role. Worked on AI-focused software solutions, software development, and building intelligent applications while collaborating with engineering teams.",
  },
  {
    icon: <FaGraduationCap size={30} />,
    year: "Sept 2024 - Dec 2025",
    title: "Master of Science in Computer Science",
    company: "Srikari Impetus Solutions PVT LTD",
    description:
      "Built a strong foundation in Artificial Intelligence, Software Engineering, Algorithms, Cloud Computing, and modern application development.",
  },

  {
    icon: <FaBrain size={28} />,
    year: "AI Journey",
    title: "Artificial Intelligence & Generative AI",
    description:
      "Exploring Machine Learning, Large Language Models, Generative AI applications, prompt engineering, and intelligent systems.",
  },

  {
    icon: <FaLaptopCode size={28} />,
    year: "Engineering Experience",
    title: "Full Stack Software Development",
    description:
      "Creating scalable applications using React, Next.js, Java, Spring Boot, Python, APIs, databases, and cloud technologies.",
  },

  {
    icon: <FaRocket size={28} />,
    year: "Continuous Growth",
    title: "Building The Future",
    description:
      "Constantly learning, experimenting with emerging technologies, and transforming ideas into meaningful solutions.",
  },
];


export default function ExperiencePage({
  isOpen,
  onClose,
}: Props) {


return (

<AnimatePresence>

{isOpen && (

<motion.div

initial={{
opacity:0,
scale:1.08,
filter:"blur(15px)",
}}

animate={{
opacity:1,
scale:1,
filter:"blur(0px)",
}}

exit={{
opacity:0,
scale:1.08,
filter:"blur(15px)",
}}

transition={{
duration:0.9,
}}

className="
fixed
inset-0
z-[100]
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
"url('/images/connect-bg.jpg')",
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
x:-20,
}}

animate={{
opacity:1,
x:0,
}}

transition={{
delay:0.2,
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

<FaArrowLeft />

Back to CREATE

</motion.button>





{/* Heading */}


<motion.h1

initial={{
opacity:0,
y:80,
}}

animate={{
opacity:1,
y:0,
}}

transition={{
duration:0.8,
}}

className="
text-6xl
md:text-8xl
font-black
tracking-[0.3em]
mt-16
"

>

EXPERIENCE

</motion.h1>





<motion.p

initial={{
opacity:0,
}}

animate={{
opacity:1,
}}

transition={{
delay:0.4,
}}

className="
max-w-4xl
mt-8
text-xl
leading-9
text-gray-200
"

>

A journey of curiosity, learning, and engineering —
exploring how technology can transform ideas into intelligent,
impactful experiences.

</motion.p>





{/* Timeline */}

<div
className="
mt-16
max-w-5xl
space-y-8
"
>


{
timeline.map((item,index)=>(


<motion.div

key={item.title}

initial={{
opacity:0,
x:-60,
}}

animate={{
opacity:1,
x:0,
}}

transition={{
delay:
0.6 + index * 0.15,
}}

whileHover={{
scale:1.03,
y:-5,
}}

className="
flex
gap-6
items-start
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



<div
className="
text-cyan-300
mt-2
"
>

{item.icon}

</div>




<div>

<h2
className="
text-2xl
font-semibold
"
>

{item.title}

</h2>



<p
className="
text-cyan-300
mt-2
"
>

{item.year}

</p>



<p
className="
mt-4
text-gray-300
leading-7
"
>

{item.description}

</p>


</div>



</motion.div>


))

}


</div>




</div>


</motion.div>


)}

</AnimatePresence>

);

}