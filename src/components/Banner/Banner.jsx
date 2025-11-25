import React from "react";
import { motion } from "framer-motion";

export default function Banner({ bgImageUrl, bgControls, textControls }) {
  const letterAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.4 },
    }),
  };

  const realty = "Realty".split("");
  const chambers = "Chambers".split("");

  return (
    <>
      {/* Background */}
      <motion.div
        className="fixed top-0 left-0 w-full h-screen bg-cover bg-bottom pointer-events-none z-0"
        style={{ backgroundImage: `url(${bgImageUrl})` }}
        animate={bgControls}
      />

      {/* Top-left title */}
      <motion.div
        className="absolute top-8 left-8 text-brandWhite font-[Gruppo] select-none z-30"
        initial="visible"
        animate="visible"
      >
        <div className="text-3xl sm:text-4xl md:text-5xl font-bold flex">
          {realty.map((char, i) => (
            <motion.span key={i} custom={i} variants={letterAnimation}>
              {char}
            </motion.span>
          ))}
        </div>
        <div className="text-3xl sm:text-4xl md:text-5xl font-bold flex">
          {chambers.map((char, i) => (
            <motion.span
              key={i}
              custom={i + realty.length}
              variants={letterAnimation}
            >
              {char}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Center content with button + tagline */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 sm:px-0 z-30 flex flex-col items-start sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto"
        animate={textControls}
        initial={{ opacity: 0 }}
      >
        {/* Button aligned with left of tagline */}
        <motion.button
          className="mb-4 px-6 py-2 text-white text-lg rounded-full font-semibold shadow-lg transition-colors duration-300"
          style={{ backgroundColor: "#A04141", border: "none" }}
          whileHover={{ scale: 1.05, backgroundColor: "#000000", color: "#ffffff", border: "none" }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          onClick={() => {
            document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
    });
          }}
        >
          Send us a Message
        </motion.button>

        {/* Tagline */}
        <motion.h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-brandWhite font-[Gruppo] text-left">
          We provide space that feels like a home.
        </motion.h1>
      </motion.div>
    </>
  );
}
