import React from "react";

export default function Footer() {
  return (
    <footer className="py-8">
      <div className="max-w-7xl mx-auto px-6 text-slate-400 text-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          © {new Date().getFullYear()} UCC Rocketry Society — Built by students
        </div>
        <div className="flex items-center gap-4">
          <a className="hover:underline" href="#privacy">
            Privacy
          </a>
          <a className="hover:underline" href="#code">
            Code of conduct
          </a>
        </div>
      </div>
    </footer>
  );
}
