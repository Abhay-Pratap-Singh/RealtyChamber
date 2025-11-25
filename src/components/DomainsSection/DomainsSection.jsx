import { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

const images = [
  {
    title: "Agriculture Land",
    desc: "Large open spaces suitable for farming and agro projects.",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    title: "Apartments",
    desc: "Modern premium apartments with top-tier amenities.",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
  {
    title: "Houses",
    desc: "Independent houses located in prime residential areas.",
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    title: "Condos",
    desc: "Luxury condos with rooftop pools and exclusive features.",
    src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  },
];

export default function ImageMarquee({ fadeVariant }) {
  const scrollerRef = useRef(null);

  const [centerIndex, setCenterIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeData, setActiveData] = useState(null);

  const slideLeft = () => {
    setCenterIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const slideRight = () => {
    setCenterIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const openModal = (item) => {
    setActiveData(item);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  return (
    <motion.div
      id="domains"
      variants={fadeVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.3 }}
      className="px-4 sm:px-6 md:px-10 py-16 relative sm:max-w-[550px] xl:max-w-[1000px] md:max-w-[600px] m-auto overflow-hidden h-[500px] bg-black"
    >
      {/* ---------------------- HEADING ---------------------- */}
      <div className="relative w-full mb-12 flex justify-start">
        <h2 className="text-4xl sm:text-5xl font-bold text-white font-[Gruppo] relative z-20">
          Domains
        </h2>
        <h2
          className="text-4xl sm:text-5xl font-bold text-[#A04141] font-[Gruppo] absolute left-0 z-10"
          style={{ transform: "scaleY(-1)", opacity: 0.5, top: "1.5rem" }}
        >
          Domains
        </h2>
      </div>

      {/* ARROWS */}
      <button
        onClick={slideLeft}
        className="absolute left-2 top-1/2 -translate-y-1/2 text-[#A04141] text-3xl z-30 bg-black/40 p-3 rounded-full hover:bg-black"
      >
        ‹
      </button>

      <button
        onClick={slideRight}
        className="absolute right-2 top-1/2 -translate-y-1/2 text-[#A04141] text-3xl z-30 bg-black/40 p-3 rounded-full hover:bg-black"
      >
        ›
      </button>

      {/* IMAGE TRACK */}
      <div
        className="relative flex items-center justify-center h-[350px] overflow-hidden"
        ref={scrollerRef}
      >
        <div
          className="flex transition-transform duration-700 ease-out gap-8"
          style={{
            transform: `translateX(calc(50% - (${centerIndex} * 260px) - 120px))`,
          }}
        >
          {images.map((item, idx) => {
            const isCenter = idx === centerIndex;

            return (
              <div
                key={idx}
                onClick={() => (isCenter ? openModal(item) : setCenterIndex(idx))}
                className={`
                  relative flex-shrink-0 w-[240px] h-[320px] rounded-2xl overflow-hidden cursor-pointer
                  transition-all duration-700 
                  ${isCenter ? "scale-110 opacity-100" : "scale-90 opacity-40"}
                `}
              >
                <img src={item.src} className="w-full h-full object-cover" />
              </div>
            );
          })}
        </div>

        {/* CENTER IMAGE TEXT POPUP */}
        <div className="absolute bottom-0 w-full flex justify-center">
          <div
            key={centerIndex}
            className="
              bg-black/50 backdrop-blur-md p-4 rounded-xl text-center text-white font-[Gruppo]
              w-[80%] max-w-md animate-slideUp
            "
          >
            <h3 className="text-2xl font-bold">{images[centerIndex].title}</h3>
            <p className="text-sm mt-1 opacity-80">{images[centerIndex].desc}</p>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && activeData && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn p-4">
          <div className="relative bg-white text-black p-6 rounded-2xl max-w-md w-full shadow-xl animate-scaleIn">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-black text-xl font-bold hover:text-[#A04141]"
            >
              ✕
            </button>

            <img
              src={activeData.src}
              alt={activeData.title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />

            <h2 className="text-2xl font-bold text-[#A04141] text-start font-[Gruppo]">
              {activeData.title}
            </h2>
            <p className="mt-3 text-gray-700 text-start font-[Gruppo]">
              {activeData.desc}
            </p>
          </div>
        </div>
      )}

      {/* ANIMATIONS */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideUp {
          animation: slideUp 0.6s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scaleIn {
          animation: scaleIn 0.25s ease-out;
        }
      `}</style>
    </motion.div>
  );
}
