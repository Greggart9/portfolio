"use client";
import { TypeAnimation } from "react-type-animation";

const TypingIntro = () => {
  return (
    <div className="text-md font-bold text-white">
      I am a{" "}
      <TypeAnimation
        sequence={[
          "Graphic Designer", 2000,
          "", 500, // this causes a backspace effect
          "Thinker", 2000,
          "", 500,
          "Artist", 2000,
          "", 500,
          "Logo Designer", 2000,
          "", 500,
        ]}
        wrapper="span"
        cursor={true}
        repeat={Infinity}
        className="inline-block text-blue-400"
      />
    </div>
  );
};

export default TypingIntro;
