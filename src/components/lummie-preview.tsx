"use client";

import Image from "next/image";
import { useState } from "react";

const characters = [
  { id: "mia", name: "Mia", prompt: "What’s something you’ve been looking forward to?" },
  { id: "leo", name: "Leo", prompt: "Let’s try that interview question one more time." },
  { id: "ava", name: "Ava", prompt: "Tell me about your day in the language you’re practicing." },
  { id: "sam", name: "Sam", prompt: "What’s on your mind? We can talk it through." },
];

const waveHeights = [8, 15, 25, 12, 31, 20, 11, 27, 35, 19, 12, 25, 15, 7];

export function LummiePreview() {
  const [character, setCharacter] = useState(characters[0]);

  return (
    <div className="lummie-preview">
      <div className="lummie-call">
        <div className="lummie-portrait">
          <Image
            key={character.id}
            src={`/products/lummie/${character.id}.jpg`}
            alt=""
            width={240}
            height={360}
            sizes="(max-width: 688px) 34vw, 220px"
          />
        </div>
        <div className="lummie-call-content">
          <p className="lummie-preview-label">Conversation preview</p>
          <div className="lummie-wave" key={character.id} aria-hidden="true">
            {waveHeights.map((height, index) => (
              <span key={index} style={{ height, animationDelay: `${index * 35}ms` }} />
            ))}
          </div>
          <div aria-live="polite">
            <p className="lummie-character-name">{character.name}</p>
            <p className="lummie-prompt">“{character.prompt}”</p>
          </div>
        </div>
      </div>
      <fieldset className="lummie-characters">
        <legend className="sr-only">Choose a character to preview</legend>
        {characters.map((option) => (
          <label key={option.id}>
            <input
              type="radio"
              name="lummie-character"
              value={option.id}
              checked={character.id === option.id}
              onChange={() => setCharacter(option)}
            />
            <span>{option.name}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
