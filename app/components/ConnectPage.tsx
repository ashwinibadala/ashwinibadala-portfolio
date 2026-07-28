"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaInstagram,
  FaPhone,
  FaMapMarkerAlt,
  FaArrowLeft,
} from "react-icons/fa";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

const contacts = [
  {
    icon: <FaEnvelope size={26} />,
    title: "Email",
    value: "ashwinibadala67@gmail.com",
    link: "mailto:ashwinibadala67@gmail.com",
  },
  {
    icon: <FaLinkedin size={26} />,
    title: "LinkedIn",
    value: "AshwiniBadala27",
    link: "https://www.linkedin.com/in/ashwini-badala27/",
  },
  {
    icon: <FaGithub size={26} />,
    title: "GitHub",
    value: "Your GitHub",
    link: "https://github.com/",
  },
  {
    icon: <FaInstagram size={26} />,
    title: "Instagram",
    value: "@asshureddyee",
    link: "https://www.instagram.com/asshu_reddyee/",
  },
  {
    icon: <FaPhone size={26} />,
    title: "Phone",
    value: "+1 5512216179",
    link: "tel:+15512216179",
  },
  {
    icon: <FaMapMarkerAlt size={26} />,
    title: "Location",
    value: "West Haven, Connecticut",
    link: "https://maps.google.com/?q=West+Haven+CT",
  },
];

export default function ConnectPage({ isOpen, onClose }: Props) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(15px)",
          }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(15px)",
          }}
          transition={{
            duration: 0.9,
          }}
          className="fixed inset-0 z-[100] overflow-y-auto"
        >
          {/* Background */}

          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/connect-bg.jpg')",
            }}
          />

          {/* Dark Overlay */}

          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Content */}

          <div className="relative z-10 min-h-screen flex flex-col justify-center px-8 md:px-24 py-20">

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              onClick={onClose}
              className="mb-10 flex items-center gap-3 text-white text-lg hover:text-cyan-300 transition"
            >
              <FaArrowLeft />
              Back to CREATE
            </motion.button>

            <motion.h1
              initial={{
                y: 80,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              transition={{
                duration: 0.8,
              }}
              className="text-7xl md:text-8xl font-black tracking-[0.4em]"
            >
              CONNECT
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.5,
              }}
              className="max-w-3xl mt-8 text-xl text-gray-200 leading-9"
            >
              I believe innovation happens when curiosity meets collaboration. If you're exploring ideas at the intersection of AI, technology, and creativity, let's create something remarkable together.
            </motion.p>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">

              {contacts.map((item, index) => (

                <motion.a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  initial={{
                    y: 50,
                    opacity: 0,
                  }}
                  animate={{
                    y: 0,
                    opacity: 1,
                  }}
                  transition={{
                    delay: 0.8 + index * 0.15,
                  }}
                  whileHover={{
                    scale: 1.04,
                    y: -8,
                  }}
                  className="
                  bg-white/10
                  backdrop-blur-xl
                  border
                  border-white/20
                  rounded-3xl
                  p-8
                  transition
                  hover:border-cyan-400
                  hover:shadow-[0_0_40px_rgba(0,255,255,0.35)]
                  "
                >

                  <div className="text-cyan-300">
                    {item.icon}
                  </div>

                  <h2 className="mt-6 text-2xl font-semibold">
                    {item.title}
                  </h2>

                  <p className="mt-3 text-gray-300 break-all">
                    {item.value}
                  </p>

                </motion.a>

              ))}

            </div>

          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
}