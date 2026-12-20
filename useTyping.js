import { useState, useEffect } from "react";

// Custom hook that gives the "typing and deleting" text effect.
// Usage:  const text = useTyping(["Web Developer", "Designer"]);
export default function useTyping(words, typeSpeed = 90, deleteSpeed = 50, pause = 1500) {
  const [wordIndex, setWordIndex] = useState(0); // which word we are on
  const [text, setText] = useState(""); // text currently visible
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let delay = isDeleting ? deleteSpeed : typeSpeed;

    // Word fully typed -> wait a little, then start deleting
    if (!isDeleting && text === currentWord) delay = pause;

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentWord) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        // Word fully deleted -> move to next word
        setIsDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      } else {
        // Add or remove one letter
        const nextLength = text.length + (isDeleting ? -1 : 1);
        setText(currentWord.substring(0, nextLength));
      }
    }, delay);

    // Clear the timer when the component updates/unmounts
    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}
