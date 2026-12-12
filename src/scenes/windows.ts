import {
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  DoubleSide,
  Group,
  InstancedMesh,
  LineBasicMaterial,
  LineLoop,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NormalBlending,
  Object3D,
  Points,
  PointsMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TubeGeometry,
  Vector3,
} from "three";

import data from "../data/hero.json";
import { disc, geometryOf } from "./shapes";
import { createStage } from "./stage";

const COLUMNS = data.fares[0]!.length;
const ROWS = data.fares.length;
/** The fare at the foot of the bars. Starting lower would make them all look alike. */
const LEAST = 0.6;

/** A rectangle with round corners. */
function plate(width: number, height: number, radius: number) {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y).quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius).quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height).quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius).quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/** Two browser windows: fares of eight airlines rise out of the large one, the small one has the Bitcoin forecasts. */
export function show(box: HTMLElement): () => void {
  const stage = createStage(box, 32);
  const { scene, camera, color } = stage;
  scene.add(new AmbientLight(0xffffff, 1.6));
  const sun = new DirectionalLight(0xffffff, 2.4);
  sun.position.set(-3, 5, 4);
  scene.add(sun);
  const all = new Group();
  scene.add(all);

  const glass = new MeshStandardMaterial({ transparent: true, opacity: 0.88, roughness: 0.6, side: DoubleSide });
  const edge = new LineBasicMaterial({ transparent: true, opacity: 0.8 });
  const faint = new MeshBasicMaterial({ transparent: true, opacity: 0.35 });
  const dots = ["violet", "blue", "muted"].map((name) => ({ name, material: new MeshBasicMaterial() }));
  const browser = (width: number, height: number) => {
    const group = new Group();
    const shape = plate(width, height, 0.12);
    const outline = geometryOf(shape.getPoints(8).flatMap((p) => [p.x, p.y, 0.004]));
    group.add(new Mesh(new ShapeGeometry(shape), glass), new LineLoop(outline, edge));
    const top = height / 2 - 0.13;
    dots.forEach(({ material }, i) => {
      const dot = new Mesh(new SphereGeometry(0.035, 12, 8), material);
      dot.position.set(-width / 2 + 0.16 + i * 0.12, top, 0.02);
      group.add(dot);
    });
    const address = new Mesh(new ShapeGeometry(plate(width * 0.5, 0.1, 0.05)), faint);
    address.position.set(0.12, top, 0.01);
    group.add(address);
    return group;
  };

  // The large window lies down, so the bars stand on it.
  const large = browser(3.5, 2.5);
  large.rotation.x = -Math.PI / 2;
  all.add(large);
  const solid = new MeshStandardMaterial({ roughness: 0.45 });
  const bars = new InstancedMesh(new BoxGeometry(0.17, 1, 0.15).translate(0, 0.5, 0), solid, ROWS * COLUMNS);
  bars.frustumCulled = false;
  all.add(bars);
  const at = (row: number, column: number) =>
    new Vector3((column - (COLUMNS - 1) / 2) * 0.265, 0, (row - (ROWS - 1) / 2) * 0.255 + 0.14);
  const heightOf = (fare: number) => (fare - LEAST) * 0.62;

  // The middle of all airlines, as a line with a ball that runs towards the departure.
  const middle = data.fares[0]!.map((_, c) => data.fares.reduce((sum, row) => sum + row[c]!, 0) / ROWS);
  const curve = new CatmullRomCurve3(middle.map((fare, c) => at(-1, c).setY(heightOf(fare) + 0.42)));
  const lineMaterial = new MeshStandardMaterial({ roughness: 0.4 });
  all.add(new Mesh(new TubeGeometry(curve, 80, 0.016, 8), lineMaterial));
  const ball = new Mesh(new SphereGeometry(0.06, 24, 16), lineMaterial);
  const glow = new Sprite(new SpriteMaterial({ map: disc(true), transparent: true, opacity: 0.6, depthWrite: false }));
  glow.scale.setScalar(0.5);
  ball.add(glow);
  all.add(ball);

  // The small window stands behind it.
  const small = browser(1.7, 1.15);
  small.position.set(-0.75, 1.75, -1.5);
  small.rotation.y = 0.25;
  all.add(small);
  const held = new MeshStandardMaterial({ roughness: 0.5 });
  const real = new MeshBasicMaterial();
  const y = (percent: number) => percent * 0.027 - 0.08;
  data.bitcoin.forEach(([low, high, change], i) => {
    const x = (i - (data.bitcoin.length - 1) / 2) * 0.095;
    const range = new Mesh(new BoxGeometry(0.05, y(high!) - y(low!), 0.04), held);
    range.position.set(x, (y(high!) + y(low!)) / 2, 0.04);
    const dot = new Mesh(new SphereGeometry(0.018, 10, 8), real);
    dot.position.set(x, Math.min(Math.max(y(change!), -0.5), 0.36), 0.075);
    small.add(range, dot);
  });

  // Simple random numbers from a fixed start, so the dust is the same on every visit.
  let seed = 3;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dust = new PointsMaterial({ size: 0.03, map: disc(), transparent: true, opacity: 0.55, depthWrite: false });
  const grains = Array.from({ length: 160 }, () => [(random() - 0.5) * 9, random() * 5 - 1.5, -1 - random() * 3]);
  scene.add(new Points(geometryOf(grains.flat()), dust));

  stage.onTheme(() => {
    const violet = color("violet");
    const blue = color("blue");
    const mixed = new Color();
    for (let row = 0; row < ROWS; row++) {
      for (let column = 0; column < COLUMNS; column++) {
        mixed.lerpColors(blue, violet, column / (COLUMNS - 1));
        bars.setColorAt(row * COLUMNS + column, mixed);
      }
    }
    bars.instanceColor!.needsUpdate = true;
    glass.color.copy(color("panel"));
    edge.color.copy(violet);
    faint.color.copy(color("muted"));
    for (const { name, material } of dots) material.color.copy(color(name));
    const warm = color("warm");
    lineMaterial.color.copy(warm);
    glow.material.color.copy(warm);
    held.color.copy(blue);
    real.color.copy(color("text"));
    dust.color.copy(color("muted"));
    // Light that adds up glows on a dark page, and would vanish on a light one.
    glow.material.blending = document.documentElement.dataset.theme === "light" ? NormalBlending : AdditiveBlending;
  });

  const helper = new Object3D();
  stage.start((seconds) => {
    const time = stage.still ? 10 : seconds;
    if (time < 3 || stage.still) {
      data.fares.forEach((row, r) =>
        row.forEach((fare, c) => {
          const grown = Math.min(Math.max(time * 1.2 - c * 0.09 - r * 0.04, 0), 1);
          helper.position.copy(at(r, c));
          helper.scale.set(1, Math.max(heightOf(fare) * (1 - (1 - grown) ** 3), 0.01), 1);
          helper.updateMatrix();
          bars.setMatrixAt(r * COLUMNS + c, helper.matrix);
        }),
      );
      bars.instanceMatrix.needsUpdate = true;
    }
    curve.getPointAt(stage.still ? 0.8 : (time * 0.12) % 1, ball.position);
    small.position.y = 1.75 + Math.sin(time * 0.8) * 0.04;
    all.rotation.y = -0.42 + Math.sin(time * 0.25) * 0.16;
    const distance = Math.max(7.6, 8.4 / camera.aspect);
    camera.position.set(0, distance * 0.52, distance * 0.86);
    camera.lookAt(0, 0.75, -0.2);
  });
  return stage.stop;
}
