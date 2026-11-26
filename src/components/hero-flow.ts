const lights = [
  { x: .87, y: .28, width: .56, height: .75, tilt: -.28, color: "141, 83, 62", opacity: .50, offset: .15 },
  { x: .72, y: .66, width: .42, height: .53, tilt: -.58, color: "185, 115, 82", opacity: .52, offset: 1.35 },
  { x: .94, y: .42, width: .34, height: .55, tilt: .32, color: "210, 165, 133", opacity: .42, offset: 2.45 },
  { x: .66, y: .42, width: .48, height: .25, tilt: -.67, color: "145, 119, 100", opacity: .28, offset: 3.8 },
  { x: .84, y: .91, width: .41, height: .43, tilt: -.16, color: "116, 64, 48", opacity: .43, offset: 4.6 },
];

const folds = [
  { offset: .7, speed: .75, lift: 0, shift: 0, strength: 1 },
  { offset: 3.15, speed: .58, lift: -.19, shift: .115, strength: .62 },
];

const feather = [
  [3.1, .04], [2.65, .06], [2.25, .08], [1.9, .1], [1.55, .11],
  [1.25, .12], [1, .13], [.76, .12], [.53, .1], [.32, .075],
];

function strokeFeather(context: CanvasRenderingContext2D, width: number, opacity: number) {
  for (const [scale, weight] of feather) {
    context.lineWidth = width * scale;
    context.globalAlpha = opacity * weight;
    context.stroke();
  }
}

function drawFolds(context: CanvasRenderingContext2D, width: number, height: number, portrait: number, time: number) {
  context.save();
  context.lineCap = "round";

  for (const fold of folds) {
    const phase = time * fold.speed + fold.offset;
    const pressure = Math.pow(.5 + .5 * Math.sin(phase), 2);
    const depth = .045 * Math.cos(phase * .86);
    const drift = .054 * Math.sin(phase - .4);
    const x = (position: number) => width * (position + fold.shift + drift - portrait * .12);
    const y = (position: number) => height * (position + fold.lift + depth);
    const softness = height * (.012 + (1 - pressure) * .026);
    const shadow = context.createLinearGradient(x(.43), y(.98), x(1.1), y(.15));
    shadow.addColorStop(0, "rgba(27, 18, 14, 0)");
    shadow.addColorStop(.43, "rgba(27, 18, 14, .64)");
    shadow.addColorStop(.67, "rgba(27, 18, 14, .75)");
    shadow.addColorStop(1, "rgba(27, 18, 14, 0)");

    context.beginPath();
    context.moveTo(x(.43), y(1.09));
    context.bezierCurveTo(x(.83), y(.94), x(.58 + depth), y(.42), x(1.13), y(.19));
    context.strokeStyle = shadow;
    strokeFeather(context, softness * 1.6, (.3 + .35 * pressure) * fold.strength);

    const highlight = context.createLinearGradient(x(.43), y(.98), x(1.1), y(.15));
    highlight.addColorStop(0, "rgba(227, 187, 160, 0)");
    highlight.addColorStop(.31, "rgba(211, 162, 135, .31)");
    highlight.addColorStop(.56, "rgba(235, 199, 173, .83)");
    highlight.addColorStop(.76, "rgba(221, 178, 152, .57)");
    highlight.addColorStop(1, "rgba(227, 187, 160, 0)");

    context.beginPath();
    context.moveTo(x(.41), y(1.06));
    context.bezierCurveTo(x(.815), y(.91), x(.56 + depth), y(.395), x(1.13), y(.165));
    context.strokeStyle = highlight;
    strokeFeather(context, softness, (.15 + .69 * pressure) * fold.strength);
  }

  context.restore();
}

export function drawHeroFlow(context: CanvasRenderingContext2D, width: number, height: number, time: number) {
  context.clearRect(0, 0, width, height);
  context.globalCompositeOperation = "screen";
  const portrait = Math.max(0, Math.min(1, (1.4 - width / height) / .8));

  // Each light has a different phase, so the gradients blend and separate continuously.
  for (const light of lights) {
    const phase = time * .51 + light.offset;
    const x = width * (light.x - portrait * .08 + .088 * Math.sin(phase));
    const y = height * (light.y + .13 * Math.cos(phase + .55));
    const scale = 1 + .13 * Math.sin(phase * .78 - light.offset);
    const glow = light.opacity * (.88 + .12 * Math.cos(phase));

    context.save();
    context.translate(x, y);
    context.rotate(light.tilt + .18 * Math.sin(phase + .4));
    context.scale(width * light.width * scale, height * light.height * scale);

    const gradient = context.createRadialGradient(0, 0, 0, 0, 0, 1);
    gradient.addColorStop(0, `rgba(${light.color}, ${glow})`);
    gradient.addColorStop(.29, `rgba(${light.color}, ${glow * .75})`);
    gradient.addColorStop(.64, `rgba(${light.color}, ${glow * .26})`);
    gradient.addColorStop(.86, `rgba(${light.color}, ${glow * .06})`);
    gradient.addColorStop(1, `rgba(${light.color}, 0)`);
    context.fillStyle = gradient;
    context.fillRect(-1, -1, 2, 2);
    context.restore();
  }

  context.globalCompositeOperation = "source-over";
  drawFolds(context, width, height, portrait, time);
}
