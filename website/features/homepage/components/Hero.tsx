"use client";
import { motion } from "motion/react";
import React from "react";
import { Users, Calendar } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <header className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-2 items-center">
      <motion.section
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-pink-400/90 font-medium">
          <span className="rounded-full bg-pink-600/20 px-2 py-1">
            Student-led
          </span>
          Rocketry & Space
        </p>

        <h2 className="mt-6 text-4xl md:text-5xl leading-tight font-extrabold">
          We build rockets that inspire — and fly.
        </h2>

        <p className="mt-6 text-slate-300 max-w-xl">
          UCC Rocketry Society brings together engineering, physics and
          passionate students to design, build and fly rockets — from high-power
          testbeds to orbital concepts. Join hands-on workshops, lead
          engineering teams, or propose your own payload.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-3 rounded-2xl px-5 py-3 bg-gradient-to-r from-pink-500 to-indigo-500 shadow-lg font-semibold"
          >
            Explore projects
          </a>
          <a
            href="#join"
            className="inline-flex items-center gap-3 rounded-2xl px-5 py-3 border border-slate-700 text-slate-200"
          >
            Become a member
          </a>
        </div>

        <div className="mt-8 flex items-center gap-6 text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/6 p-2">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold">120+</div>
              <div className="text-xs">Active members</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/6 p-2">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold">15</div>
              <div className="text-xs">Events / year</div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.aside
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="relative"
      >
        <div className="rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-800/40 to-slate-800/10">
          <div className="relative h-80 md:h-[420px] bg-gradient-to-tr from-indigo-900 via-transparent to-pink-900/10">
            <Image
              src="/images/hero-rocket.jpg"
              alt="Rocket launch"
              fill
              style={{ objectFit: "cover" }}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="absolute bottom-4 left-4 bg-black/40 p-3 rounded-2xl backdrop-blur-sm border border-white/6">
              <div className="text-xs text-slate-300">Latest flight</div>
              <div className="text-sm font-semibold">Zephyr I — 8km apogee</div>
            </div>
          </div>

          <div className="p-6 flex items-center justify-between">
            <div>
              <div className="text-xs text-slate-300">Telemetry live</div>
              <div className="font-medium">All systems nominal</div>
            </div>
            <div className="inline-flex items-center gap-3">
              <button className="rounded-lg px-3 py-2 bg-white/6">
                View telemetry
              </button>
              <button className="rounded-lg px-3 py-2 border border-slate-700">
                Download report
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </header>
  );
}
