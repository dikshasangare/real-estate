// src/hooks/useTypewriter.js
import { useState, useEffect } from "react";

export default function useTypewriter({
  words = [],
  loop = true,
  typingSpeed = 120,
  deleteSpeed = 60,
  pause = 1500,
}) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    const current = words[wordIndex % words.length];

    if (!isDeleting) {
      // typing
      timeout = setTimeout(() => {
        setText(current.slice(0, text.length + 1));
      }, typingSpeed);
      if (text === current) {
        timeout = setTimeout(() => setIsDeleting(true), pause);
      }
    } else {
      // deleting
      timeout = setTimeout(() => {
        setText(current.slice(0, text.length - 1));
      }, deleteSpeed);
      if (text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => prev + 1);
        if (!loop && wordIndex + 1 >= words.length) {
          clearTimeout(timeout);
        }
      }
    }

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    text,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deleteSpeed,
    pause,
    loop,
  ]);

  return text;
}
