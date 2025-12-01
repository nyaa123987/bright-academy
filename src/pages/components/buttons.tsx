import { useState } from "react";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function Button({ children, className = "", onClick }: ButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      className={`relative flex justify-center items-center mt-6 px-6 py-3 bg-[#000324] text-[#E8F0F3] cursor-pointer rounded-lg overflow-hidden transition-colors duration-300 hover:bg-[#11183f] ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Text + arrow container */}
      <span className="flex items-center">
        <span
          className={`transition-transform duration-300 ${
            isHovered ? "-translate-x-2" : "translate-x-0"
          }`}
        >
          {children}
        </span>

        <span
          className={`inline-block transition-transform duration-300 opacity-0 ${
            isHovered ? "translate-x-0 opacity-100" : "translate-x-2"
          }`}
        >
          ➡
        </span>
      </span>
    </button>
  );
}
