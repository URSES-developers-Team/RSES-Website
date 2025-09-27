import { Rocket } from "lucide-react";
import React from "react";

export default function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-indigo-500 rounded-2xl shadow-2xl flex items-center justify-center">
          <Rocket className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-lg font-semibold leading-tight">
            UCC Rocketry Society
          </h1>
          <p className="text-xs text-slate-300">Launch. Learn. Lead.</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-6 text-sm">
        <a className="hover:underline" href="#projects">
          Projects
        </a>
        <a className="hover:underline" href="#timeline">
          Timeline
        </a>
        <a className="hover:underline" href="#join">
          Join
        </a>
        <a className="btn-outline" href="#contact">
          Contact
        </a>
      </div>

      <div className="md:hidden">
        <button aria-label="Open menu" className="p-2 rounded-lg bg-white/6">
          Menu
        </button>
      </div>
    </nav>
  );
}
