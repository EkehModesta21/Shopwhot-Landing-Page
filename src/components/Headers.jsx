import React from "react";
import { Sparkles } from "lucide-react";

const Headers = ({ tag, title, highlightWord, description }) => {
  const parts = title.split(highlightWord);

  return (
    <div className="flex flex-col max-w-2xl items-center gap-3">
      <div className="flex py-2 px-4 gap-2 w-fit items-center bg-[#FAF6FF] border border-solid border-[#E4D2FF] rounded-4xl">
        <Sparkles className="w-5 h-5 text-[#7F23FF]" />
        <p className="text-sm text-[#7F23FF]">{tag}</p>
      </div>

      <h1 className="text-[32px]/12 font-semibold text-center lg:text-[48px]/16">
        {parts[0]}
        {highlightWord && (
          <span className="text-[#7F23FF]">{highlightWord}</span>
        )}
        {parts[1]}
      </h1>

      <p className="text-[18px]/8 font-normal text-[#858A91] text-center lg:text-[24px]">
        {description}
      </p>
    </div>
  );
};

export default Headers;
