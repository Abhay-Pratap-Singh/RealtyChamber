import React from "react";
import { motion } from "framer-motion";

import ChatTypingAnimation from "../ChatTypingAnimation";
import "./Footer.css";

export default function ContactSection({ fadeVariant }) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative w-full h-auto pb-10">
      <ChatTypingAnimation />

      <div className="relative z-10 sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto">
        <motion.section
          id="contact"
          className="flex flex-col items-start px-4 sm:px-6 md:px-10 py-16 sm:py-20 font-[Gruppo]"
        >
          {/* Heading with mirrored red effect */}
          <div className="relative mb-12 w-full flex justify-start">
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] relative z-20"
              variants={fadeVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
            >
              Contact us
            </motion.h2>

            <motion.h2
              className="absolute left-0 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[Gruppo] z-10 pointer-events-none invertedText"
              variants={fadeVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false, amount: 0.3 }}
              style={{ color: "#A04141", opacity: 0.5 }}
              animate={{
                transform: "scaleY(-1) translateY(-1.5rem)",
                opacity: 0.5,
              }}
            >
              Contact us
            </motion.h2>
          </div>

          {/* TWO COLUMN LAYOUT */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-end justify-end h-full">
            {/* LEFT column: form */}
            <motion.form
              className="w-full max-w-lg grid grid-cols-1 gap-6 sm:gap-4"
              variants={fadeVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false }}
            >
              <motion.input
                type="text"
                placeholder="Your Name"
                className="p-3 rounded-lg bg-[#262626] border border-gray-700 text-sm sm:text-base font-[Gruppo] focus:outline-none focus:border-[#A04141] transition"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.input
                  type="email"
                  placeholder="Email"
                  className="p-3 rounded-lg bg-[#262626] border border-gray-700 text-sm sm:text-base font-[Gruppo] focus:outline-none focus:border-[#A04141] transition"
                />

                <motion.input
                  type="number"
                  placeholder="Phone"
                  className="p-3 rounded-lg bg-[#262626] border border-gray-700 text-sm sm:text-base font-[Gruppo] focus:outline-none focus:border-[#A04141] transition"
                />
              </div>

              <motion.textarea
                placeholder="Message"
                rows="4"
                className="p-3 rounded-lg bg-[#262626] border border-gray-700 text-sm sm:text-base font-[Gruppo] focus:outline-none focus:border-[#A04141] transition"
              />

              <motion.button className="p-3 rounded-xl text-base sm:text-lg font-semibold font-[Gruppo] bg-[#A04141] text-white hover:bg-[#b24c4c] transition buttonStyle">
                Send Message
              </motion.button>
            </motion.form>

            {/* RIGHT column: contact info */}
            <motion.div
              variants={fadeVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: false }}
              className="flex flex-col gap-6 text-white font-[Gruppo] items-end justify-end h-full"
            >
              <div>
                <h3 className="text-2xl font-semibold text-[#A04141] text-end">
                  Email us at:
                </h3>
                <p className="text-white/80 mt-1">info@yourcompany.com</p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-[#A04141] text-end">
                  Ring us at:
                </h3>
                <p className="text-white/80 mt-1 text-end">+91 98765 43210</p>
                <p className="text-white/80 text-end">+91 91234 56789</p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-[#A04141] text-end">
                  Meet us at:
                </h3>
                <p className="text-white/80 mt-1 leading-relaxed text-end">
                  43, Vishnu Colony,
                  <br />
                  Opp. ESI Hospital,
                  <br />
                  Jaipur, Rajasthan 302006
                </p>
              </div>
            </motion.div>
          </div>

          {/* FOOTER COPYRIGHT LINE */}
          <div className="w-full text-center text-white/60 text-sm mt-16">
            © {currentYear} Real Estate Co. All rights reserved.
          </div>
        </motion.section>
      </div>
    </div>
  );
}
