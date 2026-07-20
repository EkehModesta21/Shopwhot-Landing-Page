import React from "react";
import Headers from "../components/Headers";
import Categoryimg1 from "../assets/Categoryimg1.png";
import Categoryimg2 from "../assets/Categoryimg2.png";
import Categoryimg3 from "../assets/Categoryimg3.png";
import Categoryimg4 from "../assets/Categoryimg4.png";
import Categoryimg5 from "../assets/Categoryimg5.png";
import Categoryimg6 from "../assets/Categoryimg6.png";
import Categoryimg7 from "../assets/Categoryimg7.png";
import Categoryimg8 from "../assets/Categoryimg8.png";
import Categoryimg9 from "../assets/Categoryimg9.png";
import {
  Shirt,
  Smartphone,
  Salad,
  Home,
  Baby,
  MirrorRound,
  Volleyball,
  Book,
  Phone,
} from "lucide-react";

const CategoriesCard = ({ image, imageAlt, icon: Icon, text }) => {
  return (
    <div className="w-72 h-72 rounded-4xl relative overflow-hidden group">
      <img
        src={image}
        alt={imageAlt}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-125"
      />
      <div
        className="flex py-2 px-4 w-fit items-center rounded-4xl gap-1 absolute bottom-4 left-4
       bg-white/90"
      >
        <Icon size={24} className="text-[#5E6267]" />
        <p>{text}</p>
      </div>
    </div>
  );
};

const cards = [
  {
    image: Categoryimg1,
    imageAlt: "Electronics",
    icon: Smartphone,
    text: "Electronics",
  },
  {
    image: Categoryimg2,
    imageAlt: "Fashion",
    icon: Shirt,
    text: "Fashion & Apparel",
  },
  {
    image: Categoryimg3,
    imageAlt: "Baby Products",
    icon: Baby,
    text: "Baby Products",
  },
  {
    image: Categoryimg4,
    imageAlt: "Books",
    icon: Book,
    text: "Books",
  },
  {
    image: Categoryimg5,
    imageAlt: "Sports",
    icon: Volleyball,
    text: "Sports",
  },
  {
    image: Categoryimg6,
    imageAlt: "Furniture & Appliances",
    icon: Home,
    text: "Furniture & Appliances",
  },
  {
    image: Categoryimg7,
    imageAlt: "Fashion",
    icon: MirrorRound,
    text: "Beauty & Cosmetics",
  },
  {
    image: Categoryimg8,
    imageAlt: "Food",
    icon: Salad,
    text: "Food",
  },
  {
    image: Categoryimg9,
    imageAlt: "Beauty ",
    icon: MirrorRound,
    text: "Beauty & Cosmetics",
  },
];

const Categories = () => {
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
        title="Built for every type of business."
        highlightWord="every"
        description="Whether you're selling sneakers in Ikeja or organic skincare in Abuja, our platform adapts to your category needs."
      />
      <div className="w-full">
        <div className="flex gap-4 w-max animate-scroll">
          {cards.map((card, i) => (
            <CategoriesCard key={i} {...card} />
          ))}
          {/* Duplicated this for smooth transitioning */}
          {cards.map((card, i) => (
            <CategoriesCard key={i} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
