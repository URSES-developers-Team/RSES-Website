"use client";
import { motion } from "motion/react";
import React from "react";
import Image from "next/image";

export default function HighlightedProjects() {
  const projects = [
    {
      title: "Zephyr I",
      subtitle: "Hybrid-prop flight test",
      desc: "Reached 8km apogee; testing avionics & recovery systems.",
      img: "/images/zephyr.jpg",
    },
    {
      title: "Aether Payload",
      subtitle: "Student-made microgravity experiment",
      desc: "Biology payload flown on suborbital mission prototype.",
      img: "/images/aether.jpg",
    },
    {
      title: "Aurora Launcher",
      subtitle: "Orbital-class concept",
      desc: "Preliminary design for TSTO reusable orbital launcher.",
      img: "/images/aurora.jpg",
    },
  ];

  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-12">
      <h3 className="text-2xl font-bold">Highlighted projects</h3>
      <p className="mt-2 text-slate-300 max-w-2xl">
        Hands-on student projects spanning propulsion, avionics, structures, and
        payloads. Open to multi-discipline collaboration.
      </p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <motion.article
            key={p.title}
            whileHover={{ y: -6 }}
            className="rounded-2xl bg-gradient-to-br from-white/3 to-white/2 p-0 overflow-hidden shadow-lg"
          >
            <div className="relative h-44">
              <Image
                src={p.img}
                alt={p.title}
                fill
                style={{ objectFit: "cover" }}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            </div>
            <div className="p-5">
              <div className="text-xs text-pink-300 font-semibold">
                {p.subtitle}
              </div>
              <h4 className="mt-2 font-bold text-lg">{p.title}</h4>
              <p className="mt-3 text-slate-300 text-sm">{p.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <a className="text-sm font-medium hover:underline">
                  Read case study
                </a>
                <div className="text-xs text-slate-400">
                  Updated 2 weeks ago
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
