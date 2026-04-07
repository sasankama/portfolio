/* eslint-disable react/no-unescaped-entities */
"use client";
import HeroSection from "../../components/HeroSection";
import React from "react";
import { projects } from "@/projects";
import Link from "next/link";
import { FaFigma, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { projectUI } from "../projectUI"; // ✅ correct if page.js is in src/app
import { projectUI2 } from "@/projectUI2";




export default function Home() {
  return (
    <main className="flex flex-col bg-[#121212] text-white">
      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <section
  id="about-section"
  className="min-h-screen flex flex-col justify-center items-start px-12 py-20 bg-[#1a1a1a]"
>
  <h2 className="text-4xl font-bold mb-6">About Me</h2>
  <div className="grid w-full gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
    <div>
      <p className="text-gray-400 max-w-3xl text-lg leading-relaxed mb-10">
        I&apos;m <span className="text-white font-semibold">Sasanka Malshan</span>, a passionate
        developer focused on building seamless digital experiences and engaging user interfaces.
        I enjoy solving complex problems, crafting elegant designs, and learning new technologies.
      </p>

      <div>
        <h3 className="text-2xl font-semibold mb-4">Skills</h3>
        <div className="flex flex-wrap gap-4 cursor-pointer">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Next.js",
            "Tailwind CSS",
            "Node.js",
            "Git",
            "Figma",
          ].map((skill, index) => (
            <span
              key={index}
              className="bg-[#2a2a2a] text-white px-4 py-2 rounded-full text-sm hover:bg-red-500 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="flex justify-start md:justify-end">
      <div className="flex flex-col gap-4 text-sm md:items-end">
        <a
          href="https://github.com/sasankama"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[160px] items-center justify-center gap-3 rounded-full border border-purple-900/50 bg-black/20 px-6 py-3 text-center font-medium text-white transition hover:-translate-y-0.5 hover:border-purple-700 hover:bg-[#222222]"
        >
          <FaGithub className="text-base" />
          GitHub
        </a>
        <a
          href="https://www.figma.com/@scap"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[160px] items-center justify-center gap-3 rounded-full border border-pink-900/50 bg-black/20 px-6 py-3 text-center font-medium text-white transition hover:-translate-y-0.5 hover:border-pink-700 hover:bg-[#222222]"
        >
          <FaFigma className="text-base" />
          Figma
        </a>
        <a
          href="https://www.linkedin.com/in/sasanka-malshan-054709281/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[160px] items-center justify-center gap-3 rounded-full border border-blue-900/50 bg-black/20 px-6 py-3 text-center font-medium text-white transition hover:-translate-y-0.5 hover:border-blue-700 hover:bg-[#222222]"
        >
          <FaLinkedinIn className="text-base" />
          LinkedIn
        </a>
      </div>
    </div>
  </div>
</section>



      {/* Projects Section */}
      <section id="projects-section" className="py-20 px-6 md:px-12 bg-[#121212]">
        {/* Social Links */}
        

        {/* Title */}
        <h1 className="text-4xl font-bold mb-12 text-center">My Projects</h1>

        {/* Portfolio Coding Projects */}
        {/* Top 3 cards in a row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {/* Portfolio Card */}
          <Link href={`/projects/${projects[0].slug}`} className="h-full">
            <div className="h-full min-h-[280px] flex flex-col bg-[#1a1a1a] p-6 rounded-2xl border-2 border-gray-800 hover:scale-105 hover:bg-[#222] hover:shadow-xl transition max-w-full overflow-hidden">
              <img src={projects[0].image} alt={projects[0].title} className="w-full h-32 object-cover rounded-xl mb-4 flex-shrink-0" />
              <h2 className="text-xl font-semibold mb-2">{projects[0].title}</h2>
              <p className="text-gray-400 text-sm flex-grow">{projects[0].description}</p>
            </div>
          </Link>

          {/* UI/UX Card 1 */}
          <Link href={`/UIUX/${projectUI[0].slug}`} className="h-full">
            <div className="h-full min-h-[280px] flex flex-col bg-[#1a1a1a] p-6 rounded-2xl border-2 border-gray-800 hover:scale-105 hover:bg-[#222] hover:shadow-xl transition max-w-full overflow-hidden">
              <img src={projectUI[0].image} alt={projectUI[0].title} className="w-full h-32 object-cover rounded-xl mb-4 flex-shrink-0" />
              <h2 className="text-xl font-semibold mb-2">{projectUI[0].title}</h2>
              <p className="text-gray-400 text-sm flex-grow">{projectUI[0].description}</p>
            </div>
          </Link>

          <Link href={`/UIUX2/${projectUI2[0].slug}`} className="h-full">
            <div className="h-full min-h-[280px] flex flex-col bg-[#1a1a1a] p-6 rounded-2xl border-2 border-gray-800 hover:scale-105 hover:bg-[#222] hover:shadow-xl transition max-w-full overflow-hidden">
              <img src={projectUI2[0].image} alt={projectUI2[0].title} className="w-full h-32 object-cover rounded-xl mb-4 flex-shrink-0" />
              <h2 className="text-xl font-semibold mb-2">{projectUI2[0].title}</h2>
              <p className="text-gray-400 text-sm flex-grow">{projectUI2[0].description}</p>
            </div>
          </Link>
        </div>

        {/* Second row - 3 more cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          <Link href={`/projects/${projects[1].slug}`} className="h-full">
            <div className="h-full min-h-[280px] flex flex-col bg-[#1a1a1a] p-6 rounded-2xl border-2 border-gray-800 hover:scale-105 hover:bg-[#222] hover:shadow-xl transition max-w-full overflow-hidden">
              <img src={projects[1].image} alt={projects[1].title} className="w-full h-32 object-cover rounded-xl mb-4 flex-shrink-0" />
              <h2 className="text-xl font-semibold mb-2">{projects[1].title}</h2>
              <p className="text-gray-400 text-sm flex-grow">{projects[1].description}</p>
            </div>
          </Link>

          <Link href={`/UIUX/${projectUI[1].slug}`} className="h-full">
            <div className="h-full min-h-[280px] flex flex-col bg-[#1a1a1a] p-6 rounded-2xl border-2 border-gray-800 hover:scale-105 hover:bg-[#222] hover:shadow-xl transition max-w-full overflow-hidden">
              <img src={projectUI[1].image} alt={projectUI[1].title} className="w-full h-32 object-cover rounded-xl mb-4 flex-shrink-0" />
              <h2 className="text-xl font-semibold mb-2">{projectUI[1].title}</h2>
              <p className="text-gray-400 text-sm flex-grow">{projectUI[1].description}</p>
            </div>
          </Link>

          <Link href={`/UIUX2/${projectUI2[1].slug}`} className="h-full">
            <div className="h-full min-h-[280px] flex flex-col bg-[#1a1a1a] p-6 rounded-2xl border-2 border-gray-800 hover:scale-105 hover:bg-[#222] hover:shadow-xl transition max-w-full overflow-hidden">
              <img src={projectUI2[1].image} alt={projectUI2[1].title} className="w-full h-32 object-cover rounded-xl mb-4 flex-shrink-0" />
              <h2 className="text-xl font-semibold mb-2">{projectUI2[1].title}</h2>
              <p className="text-gray-400 text-sm flex-grow">{projectUI2[1].description}</p>
            </div>
          </Link>
        </div>
      </section>


      {/* Footer */}
      <footer className="border-t border-gray-800/80 bg-[#0d0d0d]">
        <div className="max-w-6xl mx-auto px-8 md:px-12 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-xl font-bold text-white mb-3">Sasanka Malshan</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                Developer & designer crafting seamless digital experiences.
              </p>
                    {/* Contact Info */}
              <h3 className="text-xl font-bold text-white mb-3">Contact Info</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">Email: ssbkmlshn123@gmail.com</p>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">Phone: +94 782053709</p>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">whatsapp: +94 782053709</p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Quick Links</h4>
              <nav className="flex flex-col gap-3">
                <a href="#" className="text-gray-500 hover:text-red-500 transition text-sm">Home</a>
                <a href="#about-section" className="text-gray-500 hover:text-red-500 transition text-sm">About</a>
                <a href="#projects-section" className="text-gray-500 hover:text-red-500 transition text-sm">Projects</a>
                <Link href="/contact" className="text-gray-500 hover:text-red-500 transition text-sm">Contact</Link>
              </nav>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Connect</h4>
              <div className="flex gap-5">
                <a href="https://github.com/sasankama" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 transition text-sm">GitHub</a>
                <a href="https://www.figma.com/@your-username" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 transition text-sm">Figma</a>
                <a href="https://linkedin.com/in/your-username" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-red-500 transition text-sm">LinkedIn</a>
              </div>
              <a href="mailto:ssbkmlshn123@gmail.com" className="block text-gray-500 hover:text-red-500 transition text-sm mt-3">ssbkmlshn123@gmail.com</a>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800/60 text-center">
            <p className="text-gray-600 text-sm">© 2025 Sasanka Malshan. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
