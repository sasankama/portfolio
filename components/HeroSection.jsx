"use client";

import React, { useEffect } from "react";
import Link from "next/link";

const HeroSection = () => {
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.getElementById("navbar");
      if (!nav) return;
      if (window.scrollY > 50) {
        nav.classList.add("bg-[#121212]/80", "backdrop-blur-md", "shadow-md");
        nav.classList.remove("bg-transparent", "backdrop-blur-none");
      } else {
        nav.classList.add("bg-transparent", "backdrop-blur-none");
        nav.classList.remove("bg-[#121212]/80", "backdrop-blur-md", "shadow-md");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-r from-[#0f0f0f] via-[#000000] to-[#131313] text-white overflow-hidden">
      {/* Navigation Bar */}
      <header
        className="fixed top-0 left-0 w-full z-50 bg-transparent backdrop-blur-none transition-all duration-300 ease-in-out py-10 px-8"
        id="navbar"
      >
        <nav className="flex gap-12 text-lg px-12">
          <a href="#" className="hover:text-red-500">HOME</a>
          <a
            href="#about-section"
            className="hover:text-red-500"
            onClick={() =>
              document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            ABOUT
          </a>
          <a
            href="#projects-section"
            className="hover:text-red-500"
            onClick={() =>
              document.getElementById("projects-section")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            PROJECTS
          </a>
          <Link href="/contact" className="hover:text-red-500">CONTACTS</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="grid grid-cols-1 md:grid-cols-3 items-center px-12 md:px-20 pt-28 md:pt-32 pb-16 gap-8 md:gap-6">
        {/* Left - Text */}
        <div className="space-y-5 md:space-y-6 mt-16 md:mt-20 md:ml-8 order-1 md:order-1">
          <p className="uppercase text-sm tracking-[0.2em] text-gray-400">I am</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">Sasanka Malshan</h1>
          <p className="max-w-md text-gray-400 text-base md:text-lg leading-relaxed">
            Turning imagination into impactful design.
          </p>
        </div>

        {/* Center - See More button (between text and profile) */}
        <div className="flex justify-center md:justify-start md:pl-6 order-2 md:order-2 mt-28 md:mt-56">
          <button
            onClick={() =>
              document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex flex-col md:flex-row items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-white">
              <span className="text-2xl md:text-3xl text-white group-hover:text-black transition">&#8594;</span>
              <div className="absolute w-full h-full rounded-full border border-white animate-ping opacity-50"></div>
            </div>
            <span className="text-white text-base md:text-lg font-semibold">See More</span>
          </button>
        </div>

        {/* Right - Profile photo with combined circles */}
        <div className="flex justify-center items-center relative -mt-4 md:-mt-8 order-3 md:order-3 md:translate-x-2">
          {/* Outer ring */}
          <div className="absolute w-[420px] h-[420px] rounded-full border-2 border-gray-600/60"></div>
          {/* Inner circle background */}
          <div className="absolute w-[380px] h-[380px] bg-[#535353] rounded-full"></div>
          {/* Profile photo - circular, clipped to circle */}
          <div className="relative z-10 w-[340px] h-[340px] rounded-full overflow-hidden border-4 border-[#2a2a2a] shadow-2xl">
            <img
              src="/images/profile.png"
              alt="Sasanka Malshan profile photo"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </main>
    </div>
  );
};

export default HeroSection;
