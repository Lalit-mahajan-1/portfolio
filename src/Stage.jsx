import { useEffect, useRef, useState } from "react";
import { mount } from "./scene";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { asset } from "./assets";

const scenes = [
  "AI robot",
  "Developer keyboard",
  "Neural network",
  "Server stack",
];
export default function Stage() {
  const canvas = useRef(null),
    stage = useRef(null),
    intent = useRef({
      x: 0,
      y: 0,
      action: 0,
      paused: matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
  const [paused, setPaused] = useState(intent.current.paused),
    [current, setCurrent] = useState(0),
    [ready, setReady] = useState(false);
  useEffect(() => {
    const el = canvas.current,
      target = intent.current;
    let model = null,
      alive = true,
      visible = false,
      id = 0,
      progress = 0,
      goal = 0,
      index = 0,
      t = 0.3,
      x = 0,
      y = 0,
      last = 0,
      action = 0;
    const sections = [...document.querySelectorAll("[data-scene]")];
    function schedule() {
      if (!id && visible && alive && !document.hidden)
        id = requestAnimationFrame(tick);
    }
    function tick(now) {
      id = 0;
      if (!visible || !alive) return;
      let step = Math.min((now - last) / 1000, 0.05);
      last = now;
      const f = 1 - Math.exp(-step * 10);
      progress = target.paused ? index : progress + (goal - progress) * f;
      x += (target.x - x) * f;
      y += (target.y - y) * f;
      if (!target.paused) t += step;
      action = target.paused
        ? 0
        : Math.max(0, target.action - performance.now() / 1000);
      if (model) {
        model.draw(
          t,
          progress,
          target.paused ? 0 : x + (index ? Math.sin(action * 4) * action : 0),
          target.paused ? 0 : y,
          action,
        );
        if (!el.dataset.loaded) {
          el.dataset.loaded = "yes";
          setReady(true);
        }
        if (!target.paused) schedule();
      }
    }
    function scroll() {
      const focus = innerWidth <= 780 ? innerHeight * 0.68 : innerHeight * 0.5;
      let next = 0;
      for (let i = 1; i < sections.length; i++) {
        let r = sections[i].getBoundingClientRect();
        let q = Math.max(
          0,
          Math.min(1, (focus - r.top) / Math.min(380, r.height * 0.48) + 0.5),
        );
        next += q * q * (3 - 2 * q);
      }
      goal = next;
      index = Math.round(next);
      setCurrent(index);
      if (!visible || target.paused) progress = index;
      schedule();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) scroll();
    });
    observer.observe(el);
    const onLost = () => {
      model?.dispose();
      model = null;
      setReady(false);
    };
    el.addEventListener("webglcontextlost", onLost);
    scroll();
    const init = setTimeout(() => {
      try {
        model = mount(el);
      } catch (error) {
        console.warn("Using rendered artwork", error);
      }
      schedule();
    }, 80);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    document.addEventListener("visibilitychange", schedule);
    target.refresh = scroll;
    return () => {
      alive = false;
      clearTimeout(init);
      cancelAnimationFrame(id);
      observer.disconnect();
      window.removeEventListener("resize", scroll);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", schedule);
      el.removeEventListener("webglcontextlost", onLost);
      model?.dispose();
    };
  }, []);
  const go = (dir) => {
    const next = (current + dir + 4) % 4;
    const node = document.querySelector('[data-scene="' + next + '"]');
    if (!next)
      window.scrollTo({ top: 0, behavior: paused ? "instant" : "smooth" });
    else
      window.scrollTo({
        top:
          scrollY +
          node.getBoundingClientRect().top -
          (innerWidth <= 780 ? innerHeight * 0.49 : innerHeight * 0.12),
        behavior: paused ? "instant" : "smooth",
      });
  };
  function toggle() {
    intent.current.paused = !paused;
    setPaused(!paused);
    document.body.classList.toggle("paused", !paused);
    intent.current.refresh?.();
  }
  return (
    <aside
      ref={stage}
      className={"stage s" + current}
      aria-label="Interactive 3D showcase"
    >
      <div className="orbital">
        <span />
        <span />
        <span />
      </div>
      <button
        className="object"
        aria-label={current ? "Tilt " + scenes[current] : "Wave to the robot"}
        disabled={paused || !ready}
        onPointerMove={(e) => {
          let r = e.currentTarget.getBoundingClientRect();
          intent.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
          intent.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
        }}
        onPointerLeave={() => {
          intent.current.x = 0;
          intent.current.y = 0;
        }}
        onClick={() => {
          intent.current.action = performance.now() / 1000 + 1.35;
        }}
      >
        <img
          className="poster"
          key={current}
          src={asset("scene" + current + ".webp")}
          alt=""
          style={{ opacity: ready ? 0 : 1 }}
        />
        <canvas
          aria-hidden="true"
          ref={canvas}
          style={{ opacity: ready ? 1 : 0 }}
        />
      </button>
      <div className="controls">
        <button onClick={() => go(-1)} aria-label="Previous 3D scene">
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          <b>0{current + 1}</b> {scenes[current]}
        </span>
        <button onClick={() => go(1)} aria-label="Next 3D scene">
          <ArrowRight />
        </button>
        <button
          onClick={toggle}
          aria-label={paused ? "Play animation" : "Pause animation"}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </div>
    </aside>
  );
}
