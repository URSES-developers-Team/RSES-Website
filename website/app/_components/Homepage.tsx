import React from "react";
import Hero from "@/features/homepage/components/Hero";
import HighlightedProjects from "@/features/homepage/components/HighlightedProjects";
import Timeline from "@/features/homepage/components/Timeline";
import BecomeAMember from "@/features/homepage/components/BecomeAMember";
import ContactUs from "@/features/homepage/components/ContactUs";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HighlightedProjects />
      <Timeline />
      <BecomeAMember />
      <ContactUs />
    </main>
  );
}
