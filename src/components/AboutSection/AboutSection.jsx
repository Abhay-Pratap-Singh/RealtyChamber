import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

import "./AboutSection.css";

export default function AboutSection({ fadeVariant }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const paragraphs = [
    "Dual-Market Expertise — Deep local knowledge of Jaipur & Rajasthan + licensed presence in Dubai with RERA (India) & DLD (Dubai) compliance.",
    "Exclusive Inventory — Direct access to off-market deals, developer allotments, and distress sales you won’t find on portals.",
    "End-to-End Support — From site visits, legal due diligence, bank financing, golden visa assistance (Dubai), interior fit-outs — we handle everything.",
    "Transparent & Ethical — No hidden charges. Complete paperwork support. 100% money-back guarantee on disputed titles.",
    "Proven Track Record — 5,000+ happy families & investors, ₹2,000+ Cr worth of property transacted, 98% client retention & referral rate.",
    "Dedicated NRI / GCC Desk — Special team for NRIs and expatriates in UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait — seamless investments from abroad.",
    "Whether you're buying your first home in Jaipur or building a diversified portfolio across India and the Middle East — we make property investment simple, safe, and profitable.",
    "Let’s build your legacy, one property at a time. Contact us today for a free consultation and exclusive property tour — in Jaipur or Dubai."
  ];

  const itemVariant = {
    hidden: { opacity: 0, y: 30 },
    show: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.4, duration: 0.6 },
    }),
  };

  return (
    <motion.section
      id="about"
      className="flex flex-col justify-center items-start px-4 sm:px-6 md:px-10 py-16 sm:py-20 relative sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto"
    >
      {/* Heading with Mirror Effect */}
      <div className="relative mb-12 w-full flex justify-start">
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] relative z-20"
          variants={fadeVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
        >
          Why choose us?
        </motion.h2>

        <motion.h2
          className="absolute left-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] z-10 pointer-events-none invertedText"
          variants={fadeVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }}
          style={{ color: "#A04141", opacity: 0.5 }}
          animate={{ transform: "scaleY(-1) translateY(-1.5rem)", opacity: 0.5 }}
        >
          Why choose us?
        </motion.h2>
      </div>

      {/* SCROLL REVEAL PARAGRAPHS */}
      <div ref={ref} className="flex flex-col gap-6">
        {paragraphs.map((text, i) => (
          <motion.p
            key={i}
            className="max-w-3xl text-left text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed text-gray-300 px-2 sm:px-4 font-[Gruppo]"
            variants={itemVariant}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            custom={i}
          >
            {text}
          </motion.p>
        ))}
      </div>
    </motion.section>
  );
}
