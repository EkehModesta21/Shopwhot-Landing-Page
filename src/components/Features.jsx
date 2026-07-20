import React from "react";
import Headers from "../components/Headers";
import { Sparkles } from "lucide-react";
import Cardimg1 from "../assets/Cardimg1.svg";
import Cardimg2 from "../assets/Cardimg2.svg";
import Cardimg3 from "../assets/Cardimg3.svg";
import Cardimg4 from "../assets/Cardimg4.svg";
import Cardimg5 from "../assets/Cardimg5.svg";
import Cardimg6 from "../assets/Cardimg6.svg";
import Cardimg7 from "../assets/Cardimg7.svg";

const LargeCards = ({ title, description, image, imageAlt }) => {
  return (
    <div className="flex flex-col col-span-1 h-110 lg:col-span-2 bg-[#FCFAFF] border border-solid border-[#F2E9FF] items-center overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1">
      <div className="p-6 flex flex-col w-full justify-end">
        <h3 className="text-[24px]/12 font-semibold mt-2 leading-snug">
          {title}
        </h3>
        <p className="text-[20px]/10 text-[#858A91] mt-2 leading-relaxed">
          {description}
        </p>
      </div>
      <img src={image} alt={imageAlt} className="object-contain" />
    </div>
  );
};

const SmallCards = ({ title, description, image, imageAlt }) => {
  return (
    <div className="flex flex-col col-span-1 h-110  bg-[#FCFAFF] border border-solid border-[#F2E9FF]  items-center overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1">
      <div className="p-6 flex flex-col w-full justify-end">
        <h3 className="text-[24px]/12 font-semibold mt-2 leading-snug">
          {title}
        </h3>
        <p className="text-[20px]/10 text-[#858A91] mt-2 leading-relaxed">
          {description}
        </p>
      </div>
      <img
        src={image}
        alt={imageAlt}
        className="flex-1 min-h-0 w-full object-contain"
      />
    </div>
  );
};
const Features = () => {
  return (
    <section className="flex flex-col items-center gap-12 max-w-7xl mx-auto px-4 py-16">
      <Headers
        tag="Features"
        title="Everything your business needs"
        highlightWord="needs"
        description="Simple tools to help you sell more."
      />
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 ">
          <LargeCards
            title="Build a store you're proud of"
            description="Create a beautiful online store that matches your brand."
            image={Cardimg1}
            imageAlt="Feature card"
          />
          <img
            src={Cardimg6}
            alt=""
            className="hidden w-full h-110 object-cover lg:block"
          />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <SmallCards
            title="Stay organized"
            description="Manage products, orders, customers, and inventory from one dashboard."
            image={Cardimg2}
            imageAlt="Feature card"
          />
          <SmallCards
            title="Sell anywhere"
            description="Share store link across your social media platforms and customers. "
            image={Cardimg3}
            imageAlt="Feature card"
          />
          <SmallCards
            title="Get paid with ease"
            description="Accept secure payments and withdraw your earnings anytime."
            image={Cardimg4}
            imageAlt="Feature card"
          />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <img
            src={Cardimg7}
            alt=""
            className="hidden w-full h-110 object-cover lg:block"
          />
          <LargeCards
            title="Grow with confidence"
            description="Track your sales and understand how your business is performing."
            image={Cardimg5}
            imageAlt="Feature card"
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
