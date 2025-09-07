"use client";

import React from "react";
import { Meteors } from "@/components/ui/meteors";

function ContactPage() {
  return (
    <div className="relative min-h-screen bg-black px-4 pt-28 md:pt-36 flex items-center justify-center overflow-hidden">
      {/* Full Page Meteor Effect */}
      <div className="absolute inset-0 z-0">
        <Meteors number={40} />
      </div>

      {/* Contact Form Card */}
      <div className="relative z-10 w-full max-w-2xl mb-10 mt-10">
        {/* Glow Background */}
        <div className="absolute inset-0 scale-95 transform rounded-3xl bg-gradient-to-r from-blue-500 to-teal-500 blur-3xl opacity-40" />

        <div className="relative flex flex-col items-start justify-center overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 px-6 md:px-10 py-10 md:py-14 shadow-2xl">
          {/* Header */}
          <h1 className="mb-4 text-2xl md:text-3xl font-bold text-white">
            Contact Me
          </h1>
          <p className="mb-8 text-sm md:text-base text-slate-400 max-w-md">
            Have a question, a project idea, or just want to say hello? Fill out the form and I’ll get back to you soon.
          </p>

          {/* Form */}
          <form className="w-full space-y-6">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Message</label>
              <textarea
                rows={4}
                placeholder="Write your message..."
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-teal-500 px-6 py-3 font-semibold text-white hover:bg-teal-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
