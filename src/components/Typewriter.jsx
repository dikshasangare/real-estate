// src/components/Typewriter.jsx
import useTypewriter from "../hooks/useTypewriter";

export default function Typewriter({ words, className = "" }) {
  const typed = useTypewriter({
    words,
    loop: true,
    typingSpeed: 100,
    deleteSpeed: 50,
    pause: 1600,
  });

  return (
    <div className={`inline-flex items-center ${className}`}>
      <span className="text-5xl ml-1 font-semibold">{typed}</span>
      <span className="ml-2 w-1 text-5xl h-9 pt-1 bg-current animate-pulse" />{" "}
      {/* simple caret */}
    </div>
  );
}
