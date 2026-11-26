"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    id: "select", name: "Select", title: "Pick a problem worth solving",
    detail: "We start with a specific audience, a problem they face repeatedly and a reason they would choose our app over what they use today.",
    checkpoint: "Is the need recurring, and is there a clear first audience?",
    outcome: "A specific audience and a use case to test.",
  },
  {
    id: "build", name: "Build", title: "Build the first version on shared technology",
    detail: "We use our existing account and payment modules and spend product time on the experience that makes the app useful.",
    checkpoint: "What is the smallest release that delivers the core value?",
    outcome: "A usable first version on our shared platform.",
  },
  {
    id: "validate", name: "Validate", title: "Learn from the first web release",
    detail: "We launch on the web and use feedback to improve onboarding, the core experience and the paid offer before expanding distribution.",
    checkpoint: "Do people reach the core experience, return to it and choose to pay?",
    outcome: "A decision to iterate, expand or pause.",
  },
  {
    id: "expand", name: "Expand", title: "Bring the proven experience to mobile",
    detail: "When the web release gives us a reason to expand, we adapt the experience for iOS and then Android around the same account and payment foundation.",
    checkpoint: "Which parts of the experience benefit most from a native app?",
    outcome: "An iOS release, followed by an Android release.",
  },
  {
    id: "operate", name: "Operate", title: "Keep improving the product after launch",
    detail: "We own the apps we launch and keep working on reliability, the experience of returning users and what a paid plan delivers.",
    checkpoint: "Which changes improve retention and the value of a subscription?",
    outcome: "Product improvements guided by usage and feedback.",
  },
  {
    id: "reuse", name: "Reuse", title: "Carry what works into the next product",
    detail: "Improvements to accounts and payments go back into the shared platform. What we learn about onboarding, pricing and usage informs the next product decisions.",
    checkpoint: "Which improvements can the rest of the portfolio use?",
    outcome: "Better shared tools and clearer choices for the next app.",
  },
];

const desktopStory = "(min-width: 62rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)";
const readingPosition = 0.48;

export function PlatformShowcase() {
  const story = useRef<HTMLOListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];

  useEffect(() => {
    const list = story.current;
    if (!list) return;

    const rows = Array.from(list.children);
    const media = window.matchMedia(desktopStory);
    let frame = 0;

    function update() {
      frame = 0;
      if (!media.matches || !list) return;

      const line = window.innerHeight * readingPosition;
      const bounds = list.getBoundingClientRect();
      if (bounds.top > line) {
        setActiveIndex(0);
      } else if (bounds.bottom < line) {
        setActiveIndex(rows.length - 1);
      } else {
        const next = rows.findIndex((row) => row.getBoundingClientRect().bottom > line);
        if (next !== -1) setActiveIndex(next);
      }
    }

    function scheduleUpdate() {
      if (!frame && media.matches) frame = window.requestAnimationFrame(update);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    media.addEventListener("change", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      media.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  function selectStep(index: number) {
    const row = story.current?.children[index];
    if (row && window.matchMedia(desktopStory).matches) {
      const top = row.getBoundingClientRect().top + window.scrollY - window.innerHeight * readingPosition;
      window.scrollTo({ top: top + 4, behavior: "smooth" });
    } else {
      setActiveIndex(index);
    }
  }

  return (
    <div className="lifecycle">
      <div className="lifecycle-panel">
        <div className="lifecycle-visual" data-phase={Math.floor(activeIndex / 2)} aria-hidden="true">
          <picture>
            <source media="(max-width: 640px)" srcSet="/platform/release-studio-small.webp" />
            <img src="/platform/release-studio.webp" width="1280" height="720" loading="lazy" alt="" />
          </picture>
          <div className="lifecycle-caption" key={activeStep.id}>
            <span>{activeStep.name}</span>
            <p>{activeStep.outcome}</p>
          </div>
        </div>
        <div className="lifecycle-choices" role="group" aria-label="Product lifecycle stages">
          {steps.map((step, index) => (
            <button
              key={step.id}
              type="button"
              className="lifecycle-option"
              data-passed={index < activeIndex || undefined}
              aria-pressed={index === activeIndex}
              aria-controls={`stage-${step.id}`}
              onClick={() => selectStep(index)}
            >
              {step.name}
            </button>
          ))}
        </div>
      </div>
      <ol className="lifecycle-story" ref={story} aria-label="Stages of the product lifecycle">
        {steps.map((step, index) => (
          <li id={`stage-${step.id}`} key={step.id} aria-current={index === activeIndex ? "step" : undefined}>
            <div className="lifecycle-note">
              <p className="lifecycle-note-label">{step.name}</p>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              <dl className="lifecycle-checkpoint">
                <dt>Decision</dt>
                <dd>{step.checkpoint}</dd>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
