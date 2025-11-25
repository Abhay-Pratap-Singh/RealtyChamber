import "./HomePageHeaderImage.css";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

import BannerImage from "../../assets/images/HeaderImage2.png";
import BannerImageOverlay from "../../assets/images/BannerImageCutout.png";

function HomePageHeaderImage() {
  return (
    <div className="w-full">
      <img
        src={BannerImage}
        alt="Background"
        className="w-full h-auto object-contain"
      />
    </div>
  );
}

export default HomePageHeaderImage;

