import "./ChatTypingAnimation.css";
import TypingIndicator from "../TypingIndicator";
import MessageBubble from "../MessageBubble";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ChatTypingAnimation() {
  const messages = [
    { sender: "user", text: "Hi! Can you help me, I am looking to buy a home?" },
    { sender: "", text: "Yes — definately." },
    { sender: "user", text: "Great! Let's connect?" },
    { sender: "bot", text: "Absolutely!" },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedMessages, setDisplayedMessages] = useState([]);
  const listRef = useRef(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (activeIndex < messages.length) {
        setDisplayedMessages((prev) => [...prev, messages[activeIndex]]);
        setActiveIndex((i) => i + 1);
      } else {
        const resetTimeout = setTimeout(() => {
          setDisplayedMessages([]);
          setActiveIndex(0);
        }, 1500);
        return () => clearTimeout(resetTimeout);
      }
    }, 1200);

    return () => clearTimeout(timeout);
  }, [activeIndex]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [displayedMessages]);

  const nextSender = messages[activeIndex]?.sender || null;

  return (
    <div className="w-full h-full absolute inset-0 pointer-events-none opacity-40">
      <div className="w-full h-full bg-black backdrop-blur-md p-3 sm:p-4 rounded-2xl flex flex-col space-y-3 overflow-hidden">
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto space-y-3 p-2 sm:p-3"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {displayedMessages.map((msg, index) => (
              <motion.div
                key={`${index}-${msg.text}`}
                initial={{ opacity: 0, y: msg.sender === "bot" ? 40 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: msg.sender === "bot" ? 40 : -8 }}
                transition={{ duration: 0.28 }}
              >
                <MessageBubble msg={msg} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {nextSender && <TypingIndicator sender={nextSender} />}
      </div>
    </div>
  );
}