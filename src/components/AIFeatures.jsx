import React from "react";
import Headers from "../components/Headers";
// import { Sparkles } from "lucide-react";
import AIchat from "../assets/AIchat.svg";
import { Package, PackageOpen, PackageSearch, Home } from "lucide-react";

const AICards = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex max-w-2xl gap-4 p-5 bg-[#f9f9f9]">
      <div className="pt-2">
        <Icon size={24} className="text-[#7F23FF]" />
      </div>

      <div className="flex flex-col gap-0.5">
        <h1 className="text-[18px]/8 font-semibold lg:text-[22px]/10">
          {title}
        </h1>

        <p className="text-[14px]/6 font-normal text-[#858A91] lg:text-[18px]/8">
          {description}
        </p>
      </div>
    </div>
  );
};

const cards = [
  {
    icon: Package,
    title: "Tell it. It lists it.",
    description:
      "Add products faster with AI-generated titles, descriptions, and details.",
  },
  {
    icon: PackageOpen,
    title: "A customer called? Tell it.",
    description:
      "Create orders in seconds for phone, walk-in, or WhatsApp customers.",
  },
  {
    icon: PackageSearch,
    title: "New stock arrived? Tell it.",
    description:
      "Update inventory instantly and never lose track of what's in stock.",
  },
  {
    icon: Home,
    title: "Customize store look? Just ask.",
    description:
      "Refresh your banners, collections, and storefront without the hassle.",
  },
];

const AIFeatures = () => {
  return (
    <section className="flex flex-col items-center gap-12 max-w-7xl mx-auto px-4 py-16">
      <Headers
        tag="AI Features"
        title="Meet Shopwhot AI"
        highlightWord="Shopwhot AI"
        description="The more you use Shopwhot, the smarter it gets at helping you run your business."
      />

      <div className="flex flex-col gap-8 items-center lg:flex-row">
        <div className="flex flex-col gap-4">
          {cards.map((card, i) => (
            <AICards key={i} {...card} />
          ))}
        </div>
        <div>
          <img src={AIchat} alt="AI chat" />
        </div>
      </div>
    </section>
  );
};

export default AIFeatures;
