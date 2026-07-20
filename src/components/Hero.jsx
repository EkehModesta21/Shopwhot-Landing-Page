import React from "react";
import heroImg from "../assets/heroImg.svg";
import floatingCard from "../assets/floatingCard.svg";
import { Sparkles, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="flex flex-col relative justify-between items-center max-w-7xl mx-auto px-4 py-12 mt-24 gap-12 lg:px-8 lg:py-24 lg:gap-28">
      {/* ----- Hero Texts ----- */}
      <div className="flex flex-col max-w-2xl items-center gap-3">
        <div className="flex py-2 px-4 gap-2 w-fit items-center bg-[#FAF6FF] border border-solid border-[#E4D2FF]  rounded-4xl">
          <Sparkles className="w-5 h-5 text-[#7F23FF]" />
          <p className="text-sm text-[#7F23FF]">Your AI Commerce Partner</p>
        </div>
        <h1 className="text-[40px]/12 font-semibold text-center lg:text-[64px]/16 ">
          Your business deserves <span className="text-[#7F23FF]">more</span>{" "}
          than just a store
        </h1>
        <p className="text-[20px]/8 text-[#858A91] text-center lg:text-[24px]">
          Turn your Instagram page, your WhatsApp catalog, your one-room shop
          into a real online store with an AI assistant that works as hard as
          you do. Your own brand live in minutes on Shopwhot.
        </p>
        <div className="flex flex-col gap-4 mt-6 w-full justify-center items-center lg:gap-4 lg:flex-row">
          <button className="border border-solid w-full border-[#D7BBFF] text-[#7F23FF] min-w-40 px-4 py-3 font-semibold rounded-4xl lg:w-fit ">
            Log In
          </button>
          <button className="flex gap-2 w-full justify-center items-center bg-[#7F23FF] text-white px-8 py-3 font-semibold min-w-40 rounded-4xl lg:w-fit">
            Open Store for Free
            <span>
              <ArrowRight />
            </span>
          </button>
        </div>
      </div>
      {/* ----- Hero Image ----- */}
      <img
        src={floatingCard}
        alt="floatingCard"
        className="hidden absolute lg:flex top-140 left-30"
      />
      <img
        src={floatingCard}
        alt="floatingCard"
        className="hidden absolute lg:flex top-140 right-30"
      />
      <img
        src={floatingCard}
        alt="floatingCard"
        className="hidden absolute lg:flex bottom-100 left-30"
      />
      <img
        src={floatingCard}
        alt="floatingCard"
        className="hidden absolute lg:flex bottom-100 right-30"
      />
      <div>
        <img src={heroImg} alt="" />
      </div>
    </section>
  );
};

export default Hero;
