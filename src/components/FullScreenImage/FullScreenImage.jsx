import { useEffect, useState } from "react";
import FullScreenImage from "../../assets/images/HeaderImage2.png";

export default function FullScreenFadeImage() {
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const fadePoint = 300; // Change this to control fade speed
      const newOpacity = Math.max(0, 1 - window.scrollY / fadePoint);
      setOpacity(newOpacity);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-screen h-screen bg-cover bg-center bg-no-repeat pointer-events-none"
      style={{
        backgroundImage: `url(${FullScreenImage})`,
        opacity: opacity,
        transition: "opacity 0.1s linear",
      }}
    ></div>
  );
}
