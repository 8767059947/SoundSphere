import React from 'react'
import { WavyBackground } from './ui/wavy-background'
import { AnimatedTooltip } from './ui/animated-tooltip';
const instructors = [
  {
    id: 1,
    name: "Elena Briggs",
    designation: "Vocal Coach",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 2,
    name: "Marcus Lee",
    designation: "Music Theory Expert",
    image: "https://plus.unsplash.com/premium_photo-1682600099666-86a3523d2eb8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8TWFyY3VzfGVufDB8fDB8fHww",
  },
  {
    id: 3,
    name: "Priya Desai",
    designation: "Stage Performance Mentor",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=60",
  },
  {
    id: 4,
    name: "Jamal Carter",
    designation: "Sound Design Instructor",
    image: "https://images.unsplash.com/photo-1719399028942-b388a611ea8b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fE11c2ljJTIwcGVvcGxlfGVufDB8fDB8fHww",
  },
];


function Instructors() {
  return (
    <div className="relative h-[40rem] overflow-hidden flex items-center justify-center">
  <WavyBackground className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full">
    <h2 className="text-4xl font-bold text-center text-white">
      Meet Your Instructors
    </h2>
    <p className="text-lg text-center text-white mt-4 max-w-2xl">
      Discover the talented professionals who will guide your musical journey
    </p>
    <div className='flex flex-row items-center justify-center mb-10 w-full pt-5'>
        <AnimatedTooltip items={instructors} />
    </div>
  </WavyBackground>
</div>

  )
}

export default Instructors