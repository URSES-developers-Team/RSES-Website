"use client";
import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Timeline() {
  const timeline = [
    {
      year: "2022",
      img: "",
      header: "Club founded — core team assembled",
      text: "The UCC Rocketry Society was officially founded, uniting students passionate about aerospace. Initial workshops, brainstorming sessions, and team-building activities laid the foundation for the society's first projects, establishing our culture of innovation and safety.",
    },
    {
      year: "2023",
      header: "First hybrid static fire tests & launch permit",
      text: "Our team conducted the first hybrid static fire tests, gaining hands-on experience with propulsion systems. Successfully obtaining our launch permit marked a major step forward, allowing us to legally test and launch rockets, and reinforcing our commitment to rigorous safety and documentation.",
    },
    {
      year: "2024",
      header: "8km flight with full telemetry",
      text: "We achieved a major milestone with an 8km flight equipped with full telemetry. This allowed us to gather detailed flight data, analyze high-altitude dynamics, and refine our rocket designs. Team collaboration and data-driven improvements set the stage for more ambitious projects.",
    },
    {
      year: "2025",
      header: "Ambitious orbital design studies",
      text: "The society began exploring orbital-class rockets, advanced propulsion concepts, and mission planning. Collaborations with industry experts and other universities expanded our technical expertise, and our research into orbital feasibility laid the groundwork for future high-altitude missions.",
    },
  ];

  return (
    <section id="timeline" className="relative max-w-7xl mx-auto px-6 py-20">
      <h3 className="text-2xl font-bold mb-4">Our timeline</h3>
      <p className="text-slate-300 max-w-md mb-12">
        Key milestones as we grow from student project to national presence.
      </p>

      <div className="flex flex-col items-center space-y-12">
        {timeline.map((t, index) => {
          const ref = useRef<HTMLDivElement>(null);
          const isInView = useInView(ref, {
            once: false,
            margin: "-40% 0px -40% 0px",
          });

          return (
            <motion.div
              key={t.year}
              ref={ref}
              initial={{ scale: 0.95, opacity: 0.6 }}
              animate={{
                scale: isInView ? 1.05 : 0.95,
                opacity: isInView ? 1 : 0.6,
              }}
              transition={{ duration: 0.4 }}
              className="relative rounded-2xl p-8 bg-gradient-to-br from-gray-900/20 to-gray-900/10 shadow-2xl text-center md:text-left  mx-auto hover:shadow-3xl"
            >
              <div className="text-5xl md:text-6xl font-extrabold text-white">
                {t.year}
              </div>

              <div className="mt-2 text-xl md:text-2xl font-semibold text-gray-100">
                {t.header}
              </div>

              <div className="mt-6 flex flex-col md:flex-row items-start md:items-center gap-6">
                {t.img && (
                  <div className="w-full md:w-1/4 flex-shrink-0">
                    <img
                      src={t.img}
                      alt={t.header}
                      className="w-full h-auto rounded-lg object-cover shadow-lg"
                    />
                  </div>
                )}

                <div className="w-full text-gray-300 text-base md:text-lg leading-relaxed">
                  {t.text}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
