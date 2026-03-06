"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ParticlesBackground from "./ParticlesBackground";

const HomeContent: React.FC = () => (
  <div className="relative min-h-screen bg-white text-gray-900 overflow-hidden">
    {/* nav */}
    <nav className="relative z-20 flex items-center justify-between px-6 py-4">
      <div className="text-xl font-bold">PRUEBA</div>
      <div className="space-x-4">
        <Link
          href="/register"
          className="px-4 py-2 rounded bg-purple-600 text-white hover:bg-purple-700"
        >
          Sign Up
        </Link>
        <Link
          href="/login"
          className="px-4 py-2 rounded border border-purple-600 text-purple-600 hover:bg-purple-50"
        >
          Log in
        </Link>
      </div>
    </nav>

    {/* hero */}
    <div className="relative z-10 flex flex-col-reverse items-center justify-between gap-12 px-6 py-24 lg:flex-row">
      {/* left text */}
      <div className="lg:w-1/2 max-w-xl text-center lg:text-left">
        <h1 className="text-4xl font-extrabold leading-tight">
          Welcome to MyApp, your ultimate project management solution!
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Everything you need to know about one of the most popular project
          management tools. It’s time to decide if Asana is right for you.
        </p>
        <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:items-start">
          <input
            type="email"
            placeholder="Enter your work email"
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 sm:flex-1"
          />
          <button className="mt-2 w-full rounded-lg bg-purple-600 px-6 py-2 text-white hover:bg-purple-700 sm:mt-0 sm:ml-2 sm:w-auto">
            Get Started
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-500">Free forever. No credit card.</p>
      </div>

      {/* right graphic */}
      <div className="relative lg:w-1/2">
        <div className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-purple-400 to-blue-500 opacity-20" />
        
      </div>
    </div>

    {/* stats (re-use previous section) */}
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative z-10 mt-12 w-full px-6"
    >
      <div className="mx-auto max-w-4xl grid grid-cols-1 gap-8 sm:grid-cols-3">
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl">📁</span>
          <span className="text-2xl font-bold">000</span>
          <span className="text-sm text-gray-500">Proyectos gestionados</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl">👥</span>
          <span className="text-2xl font-bold">000</span>
          <span className="text-sm text-gray-500">Equipos colaborando</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="text-3xl">📝</span>
          <span className="text-2xl font-bold">000</span>
          <span className="text-sm text-gray-500">Tareas organizadas</span>
        </div>
      </div>
    </motion.section>

    <ParticlesBackground />
  </div>
);

export default HomeContent;
