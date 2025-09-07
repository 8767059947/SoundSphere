'use client'
import Link from 'next/link'
import React from 'react'
import { HoverEffect } from "./ui/card-hover-effect";

function UpcomingWebinars() {

    const featuredWebinars = [
  {
    title: "Understanding Music Theory",
    description: "Dive deep into the fundamentals of music theory and enhance your musical skills.",
    slug: "understanding-music-theory",
    isFeatured: true
  },
  {
    title: "Mastering Jazz Improvisation",
    description: "Explore the techniques and mindset behind spontaneous musical creation.",
    slug: "mastering-jazz-improvisation",
    isFeatured: true
  },
  {
    title: "Songwriting Secrets",
    description: "Learn how to craft compelling lyrics and melodies that resonate.",
    slug: "songwriting-secrets",
    isFeatured: true
  },
  {
    title: "Music Production Masterclass",
    description: "Get hands-on with DAWs, mixing, and mastering from industry pros.",
    slug: "music-production-masterclass",
    isFeatured: true
  },
  {
    title: "Live Performance Techniques",
    description: "Build stage presence and confidence for unforgettable live shows.",
    slug: "live-performance-techniques",
    isFeatured: true
  },
  {
    title: "Advanced Composition Workshop",
    description: "Push your compositional boundaries with modern harmony and orchestration.",
    slug: "advanced-composition-workshop",
    isFeatured: true
  }
];


  return (
    <div className="p-12 bg-gray-900">
  <div className="max-w-7xl mx-auto px-4 sm:px-6">
    <div className="text-center">
      <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">
        FEATURED WEBINARS
      </h2>
      <p className='mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl'>Enhance Your Musical Journey</p>
    </div>
    <div className="mt-10">
        <HoverEffect items={featuredWebinars.map(webinar => (
            {
                title: webinar.title,
                description: webinar.description,
                link: `/webinars/${webinar.slug}`
            }
        ))} />
    </div>
    <div className="mt-10 text-center">
        <Link
  href="/"
  className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
>
  View All webinars
</Link>

    </div>
  </div>
</div>

  )
}

export default UpcomingWebinars