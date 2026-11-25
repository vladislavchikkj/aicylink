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

export function PlatformShowcase() {
  const story = useRef<HTMLOListElement>(null);
  const choices = useRef<HTMLFieldSetElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const list = story.current;
    const controls = choices.current;
    if (!list || !controls || !("IntersectionObserver" in window)) return;

    const storySteps = list.querySelectorAll<HTMLElement>("[data-step-index]");
    const desktopMotion = window.matchMedia(
      "(min-width: 62rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)",
    );
    let observer: IntersectionObserver | undefined;

    function updateObservation() {
      observer?.disconnect();
      if (!desktopMotion.matches) return;

      // Use viewport height so the reading position stays consistent on wide screens.
      const readingLine = Math.round(window.innerHeight * .44);
      const nextObserver = new IntersectionObserver((entries) => {
        if (controls?.contains(document.activeElement)) return;
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActiveIndex(Number((entry.target as HTMLElement).dataset.stepIndex));
      }, { rootMargin: `-${readingLine}px 0px -${window.innerHeight - readingLine - 1}px 0px` });

      storySteps.forEach((step) => nextObserver.observe(step));
      observer = nextObserver;
    }

    updateObservation();
    desktopMotion.addEventListener("change", updateObservation);
    window.addEventListener("resize", updateObservation);
    return () => {
      observer?.disconnect();
      desktopMotion.removeEventListener("change", updateObservation);
      window.removeEventListener("resize", updateObservation);
    };
  }, []);

  return (
    <div className="lifecycle">
      <div className="lifecycle-panel">
        <fieldset className="lifecycle-choices" ref={choices}>
          <legend>Product lifecycle</legend>
          <div className="lifecycle-options">
            {steps.map((step, index) => (
              <label key={step.id} data-passed={index < activeIndex || undefined}>
                <input
                  type="radio"
                  name="product-stage"
                  value={step.id}
                  checked={index === activeIndex}
                  onChange={() => setActiveIndex(index)}
                  aria-controls={`stage-${step.id}`}
                />
                <span className="lifecycle-option">
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {step.name}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="lifecycle-notes">
          {steps.map((step, index) => (
            <div className="lifecycle-note" id={`stage-${step.id}`} key={step.id} data-active={index === activeIndex || undefined}>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              <dl className="lifecycle-checkpoint">
                <dt>Decision</dt>
                <dd>{step.checkpoint}</dd>
              </dl>
            </div>
          ))}
        </div>
      </div>
      <ol className="lifecycle-story" ref={story} aria-label="Stages of the product lifecycle">
        {steps.map((step, index) => (
          <li key={step.id} data-step-index={index} aria-current={index === activeIndex ? "step" : undefined}>
            <div>
              <h3>{step.name}</h3>
              <p>{step.outcome}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
