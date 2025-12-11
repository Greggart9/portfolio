"use client";
import { TypeAnimation } from "react-type-animation";

const TypingIntro = () => {
  return (
    <div className="text-md font-bold text-white">
      I am a{" "}
      <TypeAnimation
        sequence={[
          "Freelancer", 2000,
          "", 500,
          "Graphic Designer", 2000,
          "", 500, // this causes a backspace effect
          "WordPress Developer", 2000,
          "", 500,
          "Illustrator", 2000,
          "", 500,
          "Frontend Developer", 2000,
          "", 500,
          "Virtual Assistant", 2000,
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
