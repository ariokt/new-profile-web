import React from "react";
import ScrollSection from "@/components/ScrollSection";

const QuoteSection = () => {
  return (
    // The outer section is a tall scroll track; the inner scene sticks to the screen while
    // the scroll inside the track plays the curtains (see index.css and animations.js).
    <ScrollSection animation="quote" id="quote" className="quote-scene bg-black">
      <div className="quote-section flex flex-col items-center bg-black relative overflow-hidden">
        <div className="curtain-left origin-left motion-reduce:hidden absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-purple-900 via-black to-black z-20 border-r border-purple-500 shadow-[0_0_40px_#a855f7]" />
        <div className="curtain-right origin-right motion-reduce:hidden absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-purple-900 via-black to-black z-20 border-l border-purple-500 shadow-[0_0_40px_#a855f7]" />
        <div className="h-full bg-orange-300 opacity-70 mb-4">
          <div className="line h-full"></div>
        </div>
        <div className="quote-text px-8 md:px-40 mb-8">
          <div>
            <h3
              className="text-center text-white text-3xl sm:text-5xl lg:text-7xl xl:text-8xl leading-normal"
            >
              Design is not just what it looks like and feels like.
            </h3>
          </div>
          <div>
            <h3
              className="text-center text-3xl sm:text-5xl lg:text-7xl xl:text-8xl second-part-quote mb-4"
            >
              It is how it works.
            </h3>
            <p
              className="text-center text-2xl sm:text-4xl text-white opacity-70"
            >
              - Steve Jobs
            </p>
          </div>
        </div>
        <div className="h-full opacity-70 justify-self-end bg-purple-600">
          <div className="line h-full"></div>
        </div>
      </div>
    </ScrollSection>
  );
};

export default QuoteSection;
