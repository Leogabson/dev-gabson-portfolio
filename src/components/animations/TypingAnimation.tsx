"use client";

import { useEffect, useState } from "react";

interface TypingAnimationProps {
  texts: string[];
  speed?: number;
  pause?: number;
}

export default function TypingAnimation({
  texts,
  speed = 100,
  pause = 1500,
}: TypingAnimationProps) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (index >= texts.length) return;

    if (subIndex === texts[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), pause);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % texts.length);
      return;
    }

    const timeout = setTimeout(
      () => setSubIndex((prev) => prev + (reverse ? -1 : 1)),
      speed
    );

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, texts, speed, pause]);

  return <span>{texts[index].substring(0, subIndex)}</span>;
}
