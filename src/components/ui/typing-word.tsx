"use client";

import { useEffect, useState } from "react";

/**
 * "Hesitating" typewriter for the hero headline: it erases the word down to the
 * common prefix of both spellings, types the other one, holds, then switches
 * back, forever. Mount-ready for SSR: the first word is rendered on the server
 * so the headline is complete before hydration and without JavaScript.
 */
const HOLD_MS = 2200;
const TYPE_MS = 200;
const ERASE_MS = 300;
const PAUSE_MS = 500;

type Frame = { text: string; delay: number };

/** Number of identical leading characters in both words. */
function commonPrefixLength(a: string, b: string): number {
  let index = 0;
  while (index < a.length && index < b.length && a[index] === b[index]) {
    index += 1;
  }
  return index;
}

function eraseFrames(word: string, prefix: number): Frame[] {
  const frames: Frame[] = [];
  for (let length = word.length - 1; length >= prefix; length -= 1) {
    frames.push({ text: word.slice(0, length), delay: ERASE_MS });
  }
  return frames;
}

function typeFrames(word: string, prefix: number): Frame[] {
  const frames: Frame[] = [];
  for (let length = prefix + 1; length <= word.length; length += 1) {
    frames.push({ text: word.slice(0, length), delay: TYPE_MS });
  }
  return frames;
}

/**
 * One full cycle: hold `first`, erase to the common prefix, type `second`,
 * hold, erase, type `first`, hold. Exported for reuse/testing.
 */
export function buildTypingFrames(first: string, second: string): Frame[] {
  const prefix = commonPrefixLength(first, second);
  return [
    ...eraseFrames(first, prefix),
    { text: first.slice(0, prefix), delay: PAUSE_MS },
    ...typeFrames(second, prefix),
    { text: second, delay: HOLD_MS },
    ...eraseFrames(second, prefix),
    { text: second.slice(0, prefix), delay: PAUSE_MS },
    ...typeFrames(first, prefix),
    { text: first, delay: HOLD_MS },
  ];
}

type TypingWordProps = {
  /** Word shown on the server and in the accessible label. */
  first: string;
  /** Word the headline switches to and back from. */
  second: string;
  className?: string;
};

export function TypingWord({ first, second, className }: TypingWordProps) {
  const [text, setText] = useState(first);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const frames = buildTypingFrames(first, second);
    let index = 0;
    let timer = window.setTimeout(function step() {
      const frame = frames[index % frames.length];
      setText(frame.text);
      index += 1;
      timer = window.setTimeout(step, frame.delay);
    }, HOLD_MS);

    return () => window.clearTimeout(timer);
  }, [first, second]);

  // Reserve the width of the longest word so the centred headline does not
  // reflow on every keystroke.
  const width = `${Math.max(first.length, second.length)}ch`;

  return (
    <span className={className} style={{ minWidth: width }}>
      <span aria-hidden="true">
        {text}
        <span className="hero__typing-caret" aria-hidden="true" />
      </span>
      <span className="visually-hidden">{first}</span>
    </span>
  );
}
