'use client'
import React from 'react'
import courseData from "../data/music_courses.json"
import Link from 'next/link'
import { BackgroundGradient } from './ui/background-gradient'

interface Course {
  id: number;
  title: string;
  slug: string;
  description: string;
  price: number;
  instructor: string;
  isFeatured: boolean;
}

function FeaturedCourses() {
  const featuredCourses = courseData.courses.filter((course: Course) => course.isFeatured)

  return (
    <section className="py-16 bg-gray-900">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-sm sm:text-base text-teal-500 font-semibold tracking-widest uppercase">
          Featured Courses
        </h2>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Learn With the Best
        </h1>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4 sm:px-6 lg:px-8">
        {featuredCourses.map((course: Course) => (
          <div key={course.id} className="flex justify-center">
            <BackgroundGradient className="flex flex-col rounded-xl bg-white dark:bg-zinc-800 overflow-hidden h-full max-w-sm w-full shadow-lg transition hover:scale-[1.02]">
              <div className="p-6 flex flex-col items-center text-center flex-grow">
                <p className="text-xl font-semibold text-black dark:text-neutral-200 mb-2">
                  {course.title}
                </p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 flex-grow">
                  {course.description}
                </p>
                <Link
                  href={`/courses/${course.slug}`}
                  className="mt-auto inline-block px-4 py-2 rounded-md border border-teal-600 text-teal-700 bg-white hover:bg-teal-50 transition duration-200"
                >
                  View Course
                </Link>
              </div>
            </BackgroundGradient>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="mt-16 text-center">
        <Link
          href="/courses"
          className="inline-block px-6 py-3 rounded-md border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-100 transition duration-200"
        >
          View All Courses
        </Link>
      </div>
    </section>
  )
}

export default FeaturedCourses
