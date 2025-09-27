"use client";
import React from "react";

export default function BecomeAMember() {
  return (
    <section
      id="join"
      className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center"
    >
      <div>
        <h3 className="text-2xl font-bold">Become a member</h3>
        <p className="mt-2 text-slate-300">
          Open to UCC students of all backgrounds. No prior experience needed —
          we teach fabrication, avionics, software and rocketry safety.
        </p>

        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <li className="p-4 rounded-lg bg-white/3">
            <div className="font-semibold">Workshops</div>
            <div className="text-xs text-slate-300">
              Weekly hands-on sessions
            </div>
          </li>
          <li className="p-4 rounded-lg bg-white/3">
            <div className="font-semibold">Team roles</div>
            <div className="text-xs text-slate-300">
              Propulsion · Avionics · Aero · Structure
            </div>
          </li>
          <li className="p-4 rounded-lg bg-white/3">
            <div className="font-semibold">Mentorship</div>
            <div className="text-xs text-slate-300">
              Industry & alumni support
            </div>
          </li>
          <li className="p-4 rounded-lg bg-white/3">
            <div className="font-semibold">Funding</div>
            <div className="text-xs text-slate-300">
              Grant applications & sponsors
            </div>
          </li>
        </ul>

        <div className="mt-6 flex items-center gap-4">
          <a
            href="#contact"
            className="rounded-full px-5 py-3 bg-gradient-to-r from-pink-500 to-indigo-500 font-semibold"
          >
            Sign up
          </a>
          <a
            href="#"
            className="rounded-full px-5 py-3 border border-slate-700"
          >
            See membership tiers
          </a>
        </div>
      </div>

      <div>
        <div className="rounded-2xl p-6 bg-gradient-to-br from-white/3 to-white/2 shadow">
          <h4 className="font-bold">Newsletter</h4>
          <p className="mt-2 text-slate-300 text-sm">
            Get launch dates, build highlights and workshop invites.
          </p>

          <form
            className="mt-4 grid grid-cols-1 gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="sr-only" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@university.edu"
              required
              className="rounded-lg p-3 bg-black/20 border border-white/6"
            />
            <div className="flex gap-3">
              <button className="flex-1 rounded-lg px-4 py-3 bg-indigo-600 font-semibold">
                Subscribe
              </button>
              <button className="rounded-lg px-4 py-3 border border-white/6">
                Demo
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
