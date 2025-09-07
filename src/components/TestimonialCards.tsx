'use client'
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { cn } from "@/utils/cn"; // Make sure this utility is available

const musicSchoolTestimonials = [
  {
    quote: "Joining the music school transformed my understanding of music and helped me to truly discover my own sound. The instructors are world-class!",
    name: "Alex Johnson",
    title: "Guitar Student"
  },
  {
    quote: "The vocal training here pushed me beyond my limits. I now perform with confidence and control I never thought possible.",
    name: "Priya Mehra",
    title: "Vocal Student"
  },
  {
    quote: "From jazz theory to live ensemble practice, this school gave me the tools to become a professional musician.",
    name: "Daniel Kim",
    title: "Saxophone Student"
  },
  {
    quote: "I came in knowing nothing about music production. Now I’m mixing tracks and composing my own beats!",
    name: "Ravi Desai",
    title: "Electronic Music Student"
  }
];

function TestimonialCards() {
  return (
    <div className="relative flex h-[40rem] w-full items-center justify-center overflow-hidden bg-white dark:bg-black">
      {/* Grid background layer */}
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />
      {/* Radial gradient mask */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full">
        <h2 className="text-3xl font-bold text-center mb-8">
          Hear our Harmony: Voices of success
        </h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-8 lg:px-6">
          <InfiniteMovingCards
            items={musicSchoolTestimonials}
            direction="right"
            speed="slow"
          />
        </div>
      </div>
    </div>
  );
}

export default TestimonialCards;
