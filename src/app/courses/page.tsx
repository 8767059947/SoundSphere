"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import courseData from "@/data/music_courses.json";

function Page() {
  return (
    <div className="min-h-screen bg-black py-12 pt-36">
      {/* Heading */}
      <h1 className="text-lg md:text-5xl text-center font-sans font-bold mb-5 text-white">
        All Courses ({courseData.courses.length})
      </h1>

      {/* Courses Grid */}
      <div className="flex flex-wrap justify-center">
        {courseData.courses.map((course) => (
          <CardContainer key={course.id} className="inter-var m-4">
            <CardBody
              className="bg-gray-50 dark:bg-black relative group/card 
              border border-black/[0.1] dark:border-white/[0.2] 
              rounded-2xl p-6 w-full sm:w-[28rem] hover:shadow-xl 
              dark:hover:shadow-emerald-500/[0.15] transition-all"
            >
              {/* Course Title */}
              <CardItem
                translateZ="50"
                className="text-2xl font-semibold text-neutral-700 dark:text-white"
              >
                {course.title}
              </CardItem>

              {/* Course Description */}
              <CardItem
                as="p"
                translateZ="60"
                className="text-neutral-500 text-sm mt-3 max-w-md dark:text-neutral-300"
              >
                {course.description}
              </CardItem>

              {/* Course Image */}
              <CardItem translateZ="100" className="w-full mt-6">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl transition"
                />
              </CardItem>

              {/* Footer Actions */}
              <div className="flex justify-between items-center mt-10">
                <CardItem
                  translateZ={20}
                  as="a"
                  href={`/courses/${course.slug}`}
                  className="px-4 py-2 rounded-xl text-sm font-medium dark:text-white hover:underline"
                >
                  Learn More →
                </CardItem>
                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-5 py-2 rounded-xl bg-black dark:bg-white 
                  text-white dark:text-black text-sm font-semibold transition"
                >
                  Sign Up
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
        ))}
      </div>
    </div>
  );
}

export default Page;
