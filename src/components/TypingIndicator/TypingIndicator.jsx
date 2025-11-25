import "./TypingIndicator.css";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function TypingIndicator({ sender }) {
  return (
    <div
      className={`flex items-center ${sender === "user" ? "justify-end" : "justify-start"}`}
    >
      {sender === "bot" && (
        <div className="w-8 h-8 rounded-full bg-gray-600 mr-2 flex items-center justify-center text-sm text-white">
          B
        </div>
      )}

      <motion.div
        className="flex gap-1 mt-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ repeat: Infinity, duration: 1.2 }}
      >
        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></span>
        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-200"></span>
        <span className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-400"></span>
      </motion.div>

      {sender === "user" && (
        <div className="w-8 h-8 rounded-full bg-blue-500 ml-2 flex items-center justify-center text-sm text-white">
          Y
        </div>
      )}
    </div>
  );
}

export default TypingIndicator;