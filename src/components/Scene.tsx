import { useEffect, useRef, useState } from "react";

/** The 3D picture of the welcome area. three.js loads after the page; where it cannot run, the place stays empty. */
export function Scene() {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let left = false;
    import("../scenes/windows")
      .then(({ show }) => {
        if (!left && box.current) stop = show(box.current);
      })
      .catch(() => setFailed(true));
    return () => {
      left = true;
      stop?.();
    };
  }, []);

  if (failed) return null;
  return (
    <div
      ref={box}
      className="scene"
      role="img"
      aria-label="Two browser windows in 3D: airline fares that rise towards departure, and weekly Bitcoin forecasts with the real results"
    />
  );
}
