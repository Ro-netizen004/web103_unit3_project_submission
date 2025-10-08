import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-br from-[#006747] to-[#004C33] text-white px-8 md:px-16 py-20 shadow-2xl overflow-hidden relative">
      {/* Text Section */}
      <div className="max-w-xl text-center md:text-left relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Explore the Best Spots Around Campus
        </h1>
        <h2 className="text-lg md:text-xl font-medium text-[#FFD200] mb-6">
          Find your next favorite hangout, study nook, or chill zone.
        </h2>
        <p className="text-sm md:text-sm mb-8 text-gray-100 leading-relaxed">
          Discover where to study, grab a bite, or unwind with friends.
          Unearth hidden gems and student-loved places across USF.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button
            onClick={() =>
              document.getElementById("spots")?.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-[#FFD200] text-[#006747] font-semibold px-8 py-3 rounded-xl hover:bg-yellow-400 hover:scale-105 active:scale-95 transition duration-300"
          >
            Explore Spots
          </button>
          <button className="border-2 border-[#FFD200] text-[#FFD200] px-8 py-3 rounded-xl hover:bg-[#FFD200] hover:text-[#006747] hover:scale-105 active:scale-95 transition duration-300">
            Add a Spot
          </button>
        </div>

        <p className="mt-6 text-sm text-gray-200 italic">
          Made by USF students, for USF students.
        </p>
      </div>

      {/* Image Section */}
      <div className="mt-10 md:mt-0 md:ml-10 relative w-full md:w-auto flex justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-[#004C33]/70 to-transparent rounded-xl"></div>
        <img
          src="https://www.usf.edu/news/images/2024/usf-recognized-by-forbes-as-one-of-americas-dream-employers/forbes-article.jpg"
          alt="USF campus green with students walking"
          className="w-80 md:w-[400px] rounded-xl shadow-lg object-cover"
        />
      </div>
    </section>
  );
};

export default Hero;
