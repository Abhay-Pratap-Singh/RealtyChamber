import "./MessageBubble.css"

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ==========================
// Message Bubble Component
// ==========================
function MessageBubble({ msg }) {
  return (
    <div
      className={`flex items-end ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
    >
      {msg.sender === "bot" && (
        <div className="w-8 h-8 rounded-full bg-gray-600 mr-2 flex items-center justify-center text-sm text-white">
          B
        </div>
      )}

      <div
        className={`p-3 rounded-xl shadow-md max-w-full sm:max-w-[80%] text-white break-words ${
          msg.sender === "user" ? "bg-blue-600" : "bg-gray-700"
        }`}
      >
        {msg.text}
      </div>

      {msg.sender === "user" && (
        <div className="w-8 h-8 rounded-full bg-blue-500 ml-2 flex items-center justify-center text-sm text-white">
          Y
        </div>
      )}
    </div>
  );
}

export default MessageBubble;