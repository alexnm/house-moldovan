/**
 * Helpers for the straighten-photo skill. Needs ImageMagick 7 (`magick`).
 * Coordinates are full-size pixels of the photo as displayed (EXIF applied).
 *
 *   view    <photo> <outDir>                     smaller copy to look at
 *   zoom    <photo> <x> <y> <w> <h> <outDir>     enlarged area with a grid
 *   angle   <x1> <y1> <x2> <y2>                  rotation that levels a line
 *   rotate  <photo> <degrees> <outDir>           rotated copy, same proportions
 *   replace <photo> <rotatedCopy> <outDir>       back up the photo, then replace it
 */
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { basename, extname, join, resolve } from "node:path";

const MAX_DEGREES = 15;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const magick = (...args) =>
  execFileSync("magick", args.map(String), { encoding: "utf8" }).trim();

const number = (value, name) => {
  const n = value?.trim() ? Number(value) : NaN;
  return Number.isFinite(n) ? n : fail(`${name} must be a number`);
};

const photoPath = (value) =>
  value && existsSync(value) ? value : fail(`Photo not found: ${value}`);

/** Output file inside outDir, e.g. `lake-zoom.png`. */
const output = (outDir, photo, suffix, ext = extname(photo)) => {
  if (!outDir) fail("Missing outDir");
  mkdirSync(outDir, { recursive: true });
  return join(outDir, `${basename(photo, extname(photo))}-${suffix}${ext}`);
};

/** Width and height as displayed. */
const size = (photo) =>
  magick(photo, "-auto-orient", "-format", "%w %h", "info:")
    .split(" ")
    .map(Number);

const commands = {
  view(photo, outDir) {
    photoPath(photo);
    const out = output(outDir, photo, "view", ".jpg");
    magick(photo, "-auto-orient", "-resize", "1600x1600>", out);
    const [w, h] = size(photo);
    console.info(`${out}\nfull size ${w}x${h}`);
  },

  zoom(photo, ...rest) {
    photoPath(photo);
    const outDir = rest[4];
    const [x, y, w, h] = ["x", "y", "width", "height"].map((name, i) =>
      Math.round(number(rest[i], name)),
    );
    const [fullW, fullH] = size(photo);
    if (x < 0 || y < 0 || w < 1 || h < 1 || x + w > fullW || y + h > fullH) {
      fail(`Area must fit inside ${fullW}x${fullH}`);
    }
    const scale = 1400 / Math.max(w, h);
    const step =
      [5, 10, 20, 25, 50, 100, 200, 250, 500].find((s) => s * scale >= 90) ??
      1000;
    const draw = [];
    for (let gx = Math.ceil(x / step) * step; gx < x + w; gx += step) {
      const px = (gx - x) * scale;
      draw.push(`line ${px},0 ${px},${h * scale}`, `text ${px + 4},16 '${gx}'`);
    }
    for (let gy = Math.ceil(y / step) * step; gy < y + h; gy += step) {
      const py = (gy - y) * scale;
      draw.push(`line 0,${py} ${w * scale},${py}`, `text 4,${py - 4} '${gy}'`);
    }
    const out = output(outDir, photo, `zoom-${x}-${y}`, ".png");
    magick(
      photo,
      "-auto-orient",
      ...["-crop", `${w}x${h}+${x}+${y}`, "+repage"],
      ...["-resize", `${scale * 100}%`],
      ...["-fill", "#ff0", "-stroke", "none", "-pointsize", 16],
      ...["-draw", draw.join(" ")],
      out,
    );
    console.info(out);
  },

  angle(...values) {
    const [x1, y1, x2, y2] = ["x1", "y1", "x2", "y2"].map((name, i) =>
      number(values[i], name),
    );
    if (x1 === x2 && y1 === y2) fail("The two points are the same");
    const tilt = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
    // Distance to the nearest level or upright direction.
    const off = tilt - Math.round(tilt / 90) * 90;
    const rotation = Number((-off).toFixed(2)) || 0;
    const direction =
      rotation === 0
        ? "already straight"
        : rotation < 0
          ? "counterclockwise"
          : "clockwise";
    console.info(`rotate by ${rotation} (${direction})`);
  },

  rotate(photo, degrees, outDir) {
    photoPath(photo);
    const angle = number(degrees, "degrees");
    if (angle === 0 || Math.abs(angle) > MAX_DEGREES) {
      fail(`Degrees must be between -${MAX_DEGREES} and ${MAX_DEGREES}, not 0`);
    }
    const [w, h] = size(photo);
    const rad = (Math.abs(angle) * Math.PI) / 180;
    // Largest centered area with the same proportions and no empty corners.
    const scale = 1 / (Math.cos(rad) + Math.max(w / h, h / w) * Math.sin(rad));
    const cropW = Math.floor(w * scale) - 4;
    const cropH = Math.round((cropW * h) / w);
    const out = output(outDir, photo, "straight");
    if (resolve(out) === resolve(photo)) fail("outDir must be another folder");
    magick(
      photo,
      "-auto-orient",
      ...["-distort", "SRT", angle],
      ...["-gravity", "center", "-crop", `${cropW}x${cropH}+0+0`, "+repage"],
      ...["-quality", 95],
      out,
    );
    console.info(`${out}\n${w}x${h} -> ${cropW}x${cropH}`);
  },

  replace(photo, rotated, outDir) {
    photoPath(photo);
    photoPath(rotated);
    if (extname(photo).toLowerCase() !== extname(rotated).toLowerCase()) {
      fail("Both files must have the same format");
    }
    const backup = output(outDir, photo, `original-${Date.now()}`);
    copyFileSync(photo, backup);
    copyFileSync(rotated, photo);
    console.info(`replaced ${photo}\nbackup ${backup}`);
  },
};

const [command, ...args] = process.argv.slice(2);
if (!Object.hasOwn(commands, command ?? "")) {
  fail(`Usage: straighten.mjs ${Object.keys(commands).join("|")} …`);
}
commands[command](...args);
