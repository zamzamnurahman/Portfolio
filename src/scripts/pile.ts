import type { Body, Constraint } from "matter-js";

const STEP = 1000 / 60;
const RELEASE_EVERY = 6; // steps between two chips
const WALL = 400;
const WALL_HEIGHT = 6000;

/** Drops the children of `pit` into a pile that can be dragged and thrown. */
export function startPile(pit: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Without physics the chips fall back to the plain list.
  const giveUp = () => pit.classList.add("is-static");
  if (!("IntersectionObserver" in window)) return giveUp();

  // Fetch the physics engine shortly before the section comes into view.
  const near = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      near.disconnect();
      Promise.all([
        import("matter-js"),
        // Chip sizes depend on the font. A missing font must not stop the show.
        document.fonts.load('700 1rem "Bricolage Grotesque"').catch(() => []),
      ]).then(([module]) => run(pit, module.default)).catch(giveUp);
    },
    { rootMargin: "800px 0px" },
  );
  near.observe(pit);
}

function run(pit: HTMLElement, Matter: typeof import("matter-js")) {
  const { Bodies, Body, Composite, Constraint, Engine, Query, Sleeping } = Matter;
  const chips = [...pit.children] as HTMLElement[];

  pit.classList.add("is-live");

  let engine = Engine.create();
  let bodies: Body[] = [];
  let released = 0;
  let steps = 0;
  let width = 0;
  let height = 0;

  let visible = false;
  let started = false;
  let frame = 0;
  let last = 0;
  let owed = 0;

  let grab: Constraint | undefined;
  let grabbedChip: HTMLElement | undefined;
  let pointerId = -1;

  /** Empties the pit and puts every chip back above it. */
  function reset() {
    drop();
    width = pit.clientWidth;
    height = pit.clientHeight;
    released = 0;
    steps = 0;

    engine = Engine.create({ enableSleeping: true, positionIterations: 10, velocityIterations: 8 });
    const wall = { isStatic: true, friction: 0.6 };
    Composite.add(engine.world, [
      Bodies.rectangle(width / 2, height + WALL / 2, width + WALL * 2, WALL, wall),
      Bodies.rectangle(-WALL / 2, height - WALL_HEIGHT / 2, WALL, WALL_HEIGHT, wall),
      Bodies.rectangle(width + WALL / 2, height - WALL_HEIGHT / 2, WALL, WALL_HEIGHT, wall),
    ]);

    bodies = chips.map((chip) => {
      const w = chip.offsetWidth;
      const h = chip.offsetHeight;
      const x = w / 2 + 8 + Math.random() * Math.max(0, width - w - 16);
      return Bodies.rectangle(x, -h * 1.5, w, h, {
        chamfer: { radius: 16 },
        angle: (Math.random() - 0.5) * 0.9,
        restitution: 0.35,
        friction: 0.5,
        frictionAir: 0.012,
      });
    });
    draw();
  }

  function step() {
    if (released < bodies.length && steps++ % RELEASE_EVERY === 0) {
      Composite.add(engine.world, bodies[released++]);
    }
    Engine.update(engine, STEP);
  }

  function draw() {
    bodies.forEach((body, i) => {
      const chip = chips[i];
      const x = body.position.x - chip.offsetWidth / 2;
      const y = body.position.y - chip.offsetHeight / 2;
      chip.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
    });
  }

  function tick(now: number) {
    frame = 0;
    // After a pause, continue from where the pile was instead of catching up.
    owed += Math.min(now - last, 50);
    last = now;
    for (; owed >= STEP; owed -= STEP) step();
    draw();
    const settled = released === bodies.length && !grab && bodies.every((body) => body.isSleeping);
    if (!settled) play();
  }

  function play() {
    if (frame || !visible || !started) return;
    if (performance.now() - last > 100) last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function wake() {
    bodies.forEach((body) => Sleeping.set(body, false));
    play();
  }

  /** Pointer position inside the pit, kept off the walls. */
  function locate(event: PointerEvent) {
    const box = pit.getBoundingClientRect();
    return {
      x: Math.min(Math.max(event.clientX - box.left, 4), width - 4),
      y: Math.min(Math.max(event.clientY - box.top, 4), height - 4),
    };
  }

  function drop() {
    if (!grab) return;
    const body = grab.bodyB!;
    Composite.remove(engine.world, grab);
    // Cap the throw so a chip never flies far out of sight.
    const speed = Body.getSpeed(body);
    if (speed > 22) Body.setSpeed(body, 22);
    grabbedChip?.classList.remove("is-grabbed");
    grab = grabbedChip = undefined;
    pointerId = -1;
  }

  pit.addEventListener("pointerdown", (event) => {
    if (grab || event.button !== 0) return;
    const point = locate(event);
    const body = Query.point(bodies.slice(0, released), point).at(-1);
    if (!body) return;
    grabbedChip = chips[bodies.indexOf(body)];
    grabbedChip.classList.add("is-grabbed");
    grab = Constraint.create({
      pointA: point,
      bodyB: body,
      pointB: { x: point.x - body.position.x, y: point.y - body.position.y },
      length: 0,
      stiffness: 0.15,
      damping: 0.1,
    });
    Composite.add(engine.world, grab);
    pointerId = event.pointerId;
    pit.setPointerCapture(pointerId);
    wake();
  });

  pit.addEventListener("pointermove", (event) => {
    if (!grab || event.pointerId !== pointerId) return;
    grab.pointA = locate(event);
    wake();
  });

  for (const type of ["pointerup", "pointercancel", "lostpointercapture"] as const) {
    pit.addEventListener(type, (event) => {
      if (event.pointerId === pointerId) drop();
    });
  }

  reset();

  // Start once a good part of the pit shows; pause while it is off screen.
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (entry.intersectionRatio >= 0.35) started = true;
      if (visible) play();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    { threshold: [0, 0.35] },
  ).observe(pit);

  // Chip sizes and walls depend on the width, so a new width drops them again.
  let timer = 0;
  new ResizeObserver(() => {
    if (pit.clientWidth === width) return;
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      reset();
      play();
    }, 200);
  }).observe(pit);
}
