import React from "react";
import CTAImg from "../assets/illustrations.svg";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="flex flex-col relative bg-gradient-to-b from-[#011135] to-[#240135] justify-between items-center max-w-7xl mx-auto mt-24 gap-12 lg:rounded-4xl lg:gap-28">
      <img
        src={CTAImg}
        alt="CTA Image"
        className="absolute opacity-10 w-full"
      />
      <div className="flex flex-col max-w-2xl items-center gap-3 mx-4 my-12 lg:mx-8 lg:my-24 ">
        <h1 className="text-[32px]/12 text-white font-semibold text-center lg:text-[48px]/16 ">
          Your store is one decision away.
        </h1>
        <p className="text-[18px]/8 text-[#858A91] text-center lg:text-[24px]">
          Create a beautiful online store that reflects your brand, without the
          complicated setup.
        </p>

        <button className="flex gap-2 w-fit justify-center items-center bg-[#7F23FF] text-white min-w-40 mt-4 px-8 py-4 font-semibold rounded-[80px]">
          Open Store for Free
          <span>
            <ArrowRight />
          </span>
        </button>
      </div>
    </section>
  );
};

export default CTA;
