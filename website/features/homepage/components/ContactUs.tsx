import { Github, Mail } from "lucide-react";
import React from "react";

export default function ContactUs() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-12">
      <div className="rounded-3xl p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/30 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h4 className="text-xl font-bold">Contact & partnerships</h4>
          <p className="mt-2 text-slate-300">
            Email our outreach team for collaborations, sponsorships and media.
          </p>
          <div className="mt-4 inline-flex items-center gap-3 text-sm text-slate-200">
            <Mail className="w-4 h-4" />
            <a href="mailto:contact@uccrocketry.ie" className="hover:underline">
              contact@uccrocketry.ie
            </a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            className="rounded-lg px-4 py-2 bg-white/6 inline-flex items-center gap-2"
            href="#"
          >
            <Github className="w-4 h-4" />
            GitHub
          </a>
          <a className="rounded-lg px-4 py-2 border border-white/6" href="#">
            Sponsor
          </a>
        </div>
      </div>
    </section>
  );
}
