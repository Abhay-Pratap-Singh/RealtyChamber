import React, { useEffect, useState, useRef } from "react";
import { useAnimation } from "framer-motion";

import Navbar from "../components/Navbar";
import Banner from "../components/Banner";
import ServicesSection from "../components/ServicesSection";
import DomainsSection from "../components/DomainsSection";
import AchievementsSection from "../components/AchievementsSection";
import AboutSection from "../components/AboutSection";
import Footer from "../components/Footer";

import HeroImage from "../../src/assets/images/Tall Building Banner.jpg";

// const gold = "#D4AF37";
// const bgImageUrl = {HeroImage}
const serviceData = [
  {
    name: "Sell",
    svg: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 60 60"
        fill="none"
        className="fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_258_113)">
          <path d="M58.9929 27.313L49.8996 18.2198V7.71547C49.8996 5.81615 48.3605 4.2769 46.4583 4.2769C44.5606 4.2769 43.0215 5.81615 43.0215 7.71547V11.3418L36.2508 4.57085C32.9033 1.22518 27.0831 1.23111 23.7433 4.57691L1.00665 27.313C-0.335548 28.6579 -0.335548 30.834 1.00665 32.1768C2.34944 33.5213 4.52975 33.5213 5.87207 32.1768L28.6065 9.44003C29.3471 8.70328 30.6525 8.70329 31.3892 9.43785L54.1276 32.1768C54.8018 32.8491 55.6809 33.1835 56.5597 33.1835C57.4403 33.1835 58.3208 32.8487 58.993 32.1768C60.3357 30.8341 60.3357 28.658 58.9929 27.313Z" />
          <path d="M31.1942 15.9673C30.5337 15.3071 29.4641 15.3071 28.8055 15.9673L8.80628 35.9605C8.49053 36.2761 8.31152 36.7071 8.31152 37.1568V51.7391C8.31152 55.161 11.086 57.9353 14.5078 57.9353H24.4094V42.601H35.5881V57.9353H45.4899C48.9115 57.9353 51.686 55.161 51.686 51.7392V37.1568C51.686 36.7071 51.5085 36.2761 51.1912 35.9605L31.1942 15.9673Z" />
        </g>
        <defs>
          <clipPath id="clip0_258_113">
            <rect width="60" height="60" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
    desc: "We help you sell your property efficiently.",
    descLong:
      "We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.We help you sell your property efficiently.",
  },
  {
    name: "Buy",
    svg: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 60 60"
        fill="none"
        className="fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_258_119)">
          <path d="M0 3.75H56.25V37.5H17.2533L15.6743 45H45C49.1423 45 52.5 48.3577 52.5 52.5C52.5 56.6423 49.1423 60 45 60C40.8577 60 37.5 56.6423 37.5 52.5H22.5C22.5 56.6423 19.1421 60 15 60C10.8579 60 7.5 56.6423 7.5 52.5V47.4221L11.1848 29.9192L8.07326 11.25H0V3.75Z" />
        </g>
        <defs>
          <clipPath id="clip0_258_119">
            <rect width="60" height="60" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
    desc: "Purchase properties with confidence.",
  },
  {
    name: "Rent",
    svg: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 60 60"
        fill="none"
        className="fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M39.3755 33.75C48.6953 33.75 56.2505 26.1948 56.2505 16.875C56.2505 7.5552 48.6953 0 39.3755 0C30.0558 0 22.5006 7.5552 22.5006 16.875C22.5006 20.177 23.449 23.2575 25.0883 25.859L2.19727 48.75L13.4364 59.9891L18.7397 54.6859L12.8039 48.75L18.7506 42.8032L24.6864 48.7391L29.9897 43.4359L24.0539 37.5L30.3915 31.1623C32.993 32.8016 36.0735 33.75 39.3755 33.75ZM39.3755 26.25C44.5531 26.25 48.7505 22.0527 48.7505 16.875C48.7505 11.6973 44.5531 7.5 39.3755 7.5C34.1979 7.5 30.0006 11.6973 30.0006 16.875C30.0006 22.0527 34.1979 26.25 39.3755 26.25Z"
        />
      </svg>
    ),
    desc: "Find the best rental deals for your needs.",
  },
  {
    name: "Joint Venture",
    svg: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 60 60"
        fill="none"
        className="fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_258_123)">
          <path d="M29.9253 16.5289C29.0581 16.9487 28.1989 17.5306 27.4019 18.3285C23.4069 22.3244 19.7752 25.956 19.7752 25.956L19.7767 25.9583C19.7551 25.9801 19.7333 25.998 19.7115 26.0205C18.6774 27.0553 18.6364 28.7051 19.5913 29.7876C19.6292 29.831 19.6696 29.8738 19.7115 29.9148C20.785 30.9899 22.5282 30.9925 23.6058 29.9148L27.8008 25.7199C28.5245 25.9851 29.2361 26.1398 29.9188 26.2171C30.849 26.3202 31.7226 26.2816 32.4996 26.172C34.3935 25.9036 34.1953 25.9818 35.2938 25.6207C36.3898 25.2612 37.6213 24.5246 37.6213 24.5246L38.3669 25.2693C38.449 25.3491 40.3496 27.2527 41.3191 28.2207C41.4908 28.393 41.6365 28.535 41.7342 28.6366C41.8462 28.7534 41.9711 28.838 42.0485 28.9508L46.8857 33.7882C48.28 32.2238 49.8726 29.8939 49.676 27.2189L37.589 15.1336C37.589 15.1336 33.4053 14.8347 29.9253 16.5289Z" />
          <path d="M30.5998 46.2143C29.5294 45.1424 27.7918 45.1424 26.7207 46.2143L25.9246 47.0105C26.9932 45.9403 26.9924 44.2066 25.9221 43.1355C24.851 42.0661 23.1158 42.0661 22.0447 43.1364C23.1158 42.0661 23.1158 40.3309 22.0447 39.259C20.9745 38.1869 19.2384 38.1887 18.1673 39.259C19.2384 38.1887 19.2384 36.4527 18.1673 35.3807C17.097 34.3105 15.3611 34.3105 14.2898 35.3823L11.8922 37.7791C10.8211 38.851 10.8211 40.5854 11.8922 41.6573C12.9625 42.7277 14.6978 42.7277 15.7688 41.6573C14.6977 42.7277 14.6977 44.4636 15.7688 45.5347C16.8407 46.605 18.5759 46.605 19.647 45.5347C18.5759 46.605 18.5759 48.3403 19.647 49.4122C20.718 50.4825 22.4532 50.4825 23.5245 49.4122L24.3216 48.6143C23.2529 49.6862 23.2536 51.4198 24.3239 52.491C25.395 53.5611 27.1302 53.5611 28.2014 52.491L30.5999 50.0924C31.67 49.0198 31.67 47.2846 30.5998 46.2143Z" />
          <path d="M59.5293 20.8922L45.4148 6.77602C44.7877 6.15059 43.7739 6.15059 43.1485 6.77602L38.6214 11.303C37.996 11.9284 37.996 12.9423 38.6214 13.5686L52.7376 27.6839C53.3622 28.3109 54.3777 28.3109 55.0024 27.6839L59.5293 23.156C60.1564 22.5323 60.1564 21.5184 59.5293 20.8922ZM55.506 24.0225C54.8322 24.6947 53.7426 24.6947 53.0712 24.0225C52.3991 23.3495 52.3991 22.2599 53.0712 21.5877C53.7426 20.9155 54.8322 20.9155 55.506 21.5877C56.1782 22.2599 56.1774 23.3495 55.506 24.0225Z" />
          <path d="M21.377 11.7028L16.8507 7.17586C16.2254 6.55043 15.2107 6.55043 14.5852 7.17586L0.469072 21.2919C-0.156357 21.9157 -0.156357 22.9313 0.469072 23.5559L4.99614 28.0845C5.62075 28.7092 6.637 28.7092 7.26079 28.0845L21.377 13.9683C22.0032 13.3429 22.0032 12.3289 21.377 11.7028ZM6.92786 24.4222C6.25567 25.0936 5.16536 25.0936 4.49306 24.4222C3.82099 23.7493 3.82099 22.6596 4.49306 21.9874C5.16524 21.3154 6.25567 21.3154 6.92786 21.9874C7.60005 22.6596 7.60005 23.7492 6.92786 24.4222Z" />
          <path d="M46.5854 36.6573L45.7103 35.7805L37.2131 27.2834L36.6409 27.5372L36.0179 27.7621L35.9729 27.7758C35.8633 27.8105 34.8381 28.124 32.8168 28.41C31.7481 28.5592 30.6892 28.5777 29.664 28.4609C29.2587 28.4158 28.8557 28.3496 28.4575 28.2626L25.2047 31.5139C23.2502 33.4683 20.0677 33.4683 18.1132 31.5139C18.0447 31.4446 17.9786 31.3744 17.9174 31.3051L17.8964 31.2817C16.6625 29.8826 16.3491 27.9676 16.9294 26.3058L18.1801 24.3594L18.1778 24.3571L25.8045 16.7312C26.1147 16.4217 26.4403 16.1332 26.7788 15.8608C24.4021 15.3941 22.4081 15.5319 22.4081 15.5319L10.3235 27.6187C10.1608 29.8438 11.6889 32.2826 12.776 33.7068C14.7321 31.8361 17.8431 31.8604 19.7652 33.7834C20.4809 34.4983 20.9315 35.3792 21.1215 36.3027C22.0467 36.4946 22.9269 36.9443 23.6426 37.66C24.3582 38.3765 24.8088 39.2574 24.999 40.1817C25.9234 40.3719 26.8051 40.8216 27.5201 41.5374C27.998 42.0153 28.3582 42.5666 28.6008 43.1566C29.9016 43.1405 31.2073 43.6272 32.197 44.6161C34.1482 46.5657 34.1474 49.7411 32.197 51.6899L31.3991 52.4894L31.7988 52.8892C32.8709 53.9611 34.6059 53.9611 35.6772 52.8892C36.7483 51.8188 36.7483 50.0829 35.6772 49.0117L36.475 49.8121C37.5469 50.8824 39.2813 50.8824 40.3524 49.8121C41.4234 48.7402 41.4243 47.005 40.3524 45.9331C41.4243 47.005 43.1586 47.005 44.2297 45.9331C45.3001 44.8636 45.3025 43.1276 44.2297 42.0556C45.3025 43.1276 47.0368 43.1276 48.1072 42.0556C49.1791 40.9854 49.1791 39.2493 48.1072 38.179L46.5854 36.6573Z" />
        </g>
        <defs>
          <clipPath id="clip0_258_123">
            <rect width="60" height="60" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
    desc: "Partner with us for profitable ventures.",
  },
  {
    name: "Property Exchange",
    svg: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 60 60"
        fill="none"
        className="fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clip-path="url(#clip0_258_130)">
          <path d="M18.75 60V48.75H60V41.25H18.75V30H15L0 45L15 60H18.75Z" />
          <path d="M41.25 30V18.75H3.27835e-07L0 11.25H41.25V1.63917e-07L45 0L60 15L45 30H41.25Z" />
        </g>
        <defs>
          <clipPath id="clip0_258_130">
            <rect width="60" height="60" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
    desc: "Swap properties easily and securely.",
  },
];
const domainImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
];

export default function RealEstateSite() {
  const [active, setActive] = useState("intro");
  const [navWhite, setNavWhite] = useState(true);
  const sections = {
    intro: useRef(null),
    services: useRef(null),
    domains: useRef(null),
    about: useRef(null),
    contact: useRef(null),
  };
  const bgControls = useAnimation();
  const textControls = useAnimation();
  const fadeVariant = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeInOut" } },
  };
  const links = [
    { id: "services", label: "Services" },
    { id: "domains", label: "Domains" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];
  const bannerText = "We provide space that feels like home";

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const fadeOutPoint = windowHeight * 0.5;
      if (window.scrollY < fadeOutPoint) {
        const opacity = 1 - window.scrollY / fadeOutPoint;
        bgControls.start({
          opacity,
          transition: { duration: 0.8, ease: "easeInOut" },
        });
        textControls.start({
          opacity,
          transition: { duration: 0.8, ease: "easeInOut" },
        });
        setNavWhite(true);
      } else {
        bgControls.start({
          opacity: 0,
          transition: { duration: 0.8, ease: "easeInOut" },
        });
        textControls.start({
          opacity: 0,
          transition: { duration: 0.8, ease: "easeInOut" },
        });
        setNavWhite(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [bgControls, textControls]);

  return (
    <div className="w-full h-full font-sans text-white scroll-smooth bg-black overflow-x-hidden">
      <Banner
        navWhite={navWhite}
        bgImageUrl={HeroImage}
        bgControls={bgControls}
        textControls={textControls}
        bannerText={bannerText}
      />
      <Navbar links={links} active={active} navWhite={navWhite} />
      <div className="relative z-20">
        <div className="h-screen" />
        <ServicesSection fadeVariant={fadeVariant} serviceData={serviceData} />
        <DomainsSection fadeVariant={fadeVariant}/>
        <AchievementsSection fadeVariant={fadeVariant}/>
        <AboutSection fadeVariant={fadeVariant} />
        <Footer fadeVariant={fadeVariant} />
        <footer className="w-full p-4 sm:p-5 bg-black text-center text-white text-xs sm:text-sm md:text-base font-[Gruppo]">
          
        </footer>
      </div>
    </div>
  );
}
