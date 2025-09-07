"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const content = [
  {
    title: "Interactive Music Lessons",
    description:
      "Master instruments like guitar, piano, and drums through guided lessons that adapt to your pace and style. Learn by doing, with real-time feedback and practice challenges.",
  },
  {
    title: "Live Jam Sessions",
    description:
      "Connect with musicians worldwide and jam together in real time. Share riffs, improvise melodies, and build musical chemistry—no matter where you are.",
  },
  {
    title: "Track Your Progress",
    description:
      "Visualize your musical journey with progress dashboards. From mastering chords to composing full tracks, celebrate every milestone you hit.",
  },
  {
    title: "AI-Powered Composition",
    description:
      "Generate chord progressions, melodies, and lyrics with the help of AI. Whether you're stuck or just exploring, get creative support instantly.",
  },
  {
    title: "Genre Explorer",
    description:
      "Dive into different musical styles—from classical to EDM—and understand their roots, rhythms, and techniques. Expand your sonic vocabulary.",
  },
  {
    title: "Music Theory Playground",
    description:
      "Learn scales, intervals, and harmony through interactive tools and games. Make theory fun and intuitive, no matter your skill level.",
  },
];

function WhyChooseUs() {
  return (
    <section className="pt-16 bg-gray-950 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h2 className="text-sm sm:text-base text-teal-500 font-semibold tracking-widest uppercase">
          Why Choose Us
        </h2>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight">
          Elevate Your Music Journey
        </h1>
        <p className="mt-4 text-neutral-400 text-sm sm:text-base">
          Discover how our platform transforms learning, collaboration, and creativity for musicians of all levels.
        </p>
      </div>

      <StickyScroll content={content} />
    </section>
  );
}

export default WhyChooseUs;
