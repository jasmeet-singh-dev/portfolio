// Writes the numbers of the 3D picture from the results of the two projects, cloned next to this folder:
// node scripts/hero.mjs
import { readFileSync, writeFileSync } from "node:fs";

const read = (path) => JSON.parse(readFileSync(new URL(`../../${path}`, import.meta.url), "utf8"));
const { checks, findings } = read("Flight_Price_Predictor/src/data/report.json");

// Fares of eight airlines on some days before departure, as multiples of the fare one month before.
const days = [1, 2, 3, 5, 7, 10, 14, 18, 22, 28, 39, 55];
const airlines = [
  "Ryanair",
  "KLM",
  "British Airways",
  "Scandinavian Airlines",
  "Lufthansa",
  "easyJet",
  "Iberia",
  "Air France",
];
const fares = airlines.map((name) =>
  days.map((d) => Number(findings.curves[name][checks.indexOf(d)].toFixed(3))).reverse(),
);

// The last weekly Bitcoin forecasts: low, high and the real change, in percent.
const weeks = read("Crypto_Tracker/src/data/track-record.json")["btc-bitcoin"].slice(-16);
const bitcoin = weeks.map(([, ...numbers]) => numbers);

writeFileSync(new URL("../src/data/hero.json", import.meta.url), `${JSON.stringify({ airlines, fares, bitcoin })}\n`);
