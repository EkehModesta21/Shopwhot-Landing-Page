import React from "react";
import Headers from "../components/Headers";
import Categoryimg1 from "../assets/Categoryimg1.png";
import { ArrowRight } from "lucide-react";

const StoreCard = ({
  logo,
  logoAlt,
  storeName,
  category,
  productImg,
  productImgAlt,
}) => {
  return (
    <div className="flex flex-col gap-6 min-w-80 p-6 border border-solid rounded-xl ">
      <div className="flex gap-3 items-center">
        <img src={logo} alt={logoAlt} className="w-13 h-auto rounded-sm" />
        <div className="flex flex-col w-full ">
          <h1 className="font-bold text-[18px]">{storeName}</h1>
          <p className="text-[16px]">{category}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <img src={productImg} alt={productImgAlt} className="rounded-sm" />
        <img src={productImg} alt={productImgAlt} className="rounded-sm" />
        <img src={productImg} alt={productImgAlt} className="rounded-sm" />
      </div>
      <button className="flex gap-2 w-full justify-center items-center border border-solid border-purple-100 text-[#7F23FF] min-w-40 px-4 py-3 font-semibold rounded-4xl">
        Open Store
        <span>
          <ArrowRight />
        </span>
      </button>
    </div>
  );
};

const Stores = () => {
  return (
    <section
      className="
        flex
        flex-col
        items-center
        gap-12
        max-w-7xl
        mx-auto
        px-4
        py-16"
    >
      <Headers
        tag="Made for everyone"
        title="Popular stores on Shopwhot"
        highlightWord="stores"
        description="Discover thriving sellers across Nigeria. Shop, follow, and get inspired by what's possible."
      />
      <div>
        <div className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory gap-6 w-full">
          <StoreCard
            logo={Categoryimg1}
            imageAlt="Fashion"
            storeName="Macdel Stores"
            category="Fashion"
            productImg={Categoryimg1}
            productImgAlt="Store Product"
          />
          <StoreCard
            logo={Categoryimg1}
            imageAlt="Fashion"
            storeName="Macdel Stores"
            category="Fashion"
            productImg={Categoryimg1}
            productImgAlt="Store Product"
          />
          <StoreCard
            logo={Categoryimg1}
            imageAlt="Fashion"
            storeName="Macdel Stores"
            category="Fashion"
            productImg={Categoryimg1}
            productImgAlt="Store Product"
          />
        </div>
      </div>
    </section>
  );
};

export default Stores;
