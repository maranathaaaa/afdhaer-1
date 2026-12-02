"use client";

const lines = [["High", "Quality", "Salt"], ["for", "a", "Healthy", "Life"]];

export default function AnimatedHeadline() {
  return <h1 data-reveal-item aria-label="High Quality Salt for a Healthy Life" className="text-5xl md:text-7xl font-extrabold leading-[1.05] text-neutral-900 text-balance">
    <span aria-hidden="true" className="headline-lines">
      {lines.map((line, lineIndex) => <span className="headline-line" key={line.join("-")}>{line.map((word, wordIndex) => { const index = lineIndex * 4 + wordIndex; return <span key={word} className="headline-word-wrap"><span className={`headline-word ${word === "Salt" ? "text-green-800" : ""}`} style={{ "--i": index } as React.CSSProperties}>{word}</span></span>; })}</span>)}
    </span>
  </h1>;
}
