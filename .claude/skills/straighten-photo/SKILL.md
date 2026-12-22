---
name: straighten-photo
description: Level a tilted photo on the House Moldovan website by rotating it slightly and trimming the edges. Use when the user asks to straighten, level or slightly rotate a photo, fix a crooked horizon, or asks whether a photo would look better rotated.
argument-hint: "[photo name, e.g. essaouira-sunset]"
---

# Straighten a photo

Photo to work on: $ARGUMENTS

The script next to this file does the measuring and rotating. It needs ImageMagick (`magick`). Run it from the repo root:

```
node .claude/skills/straighten-photo/straighten.mjs <command> …
```

## Steps

1. **Find the photo.** Photos live in `apps/*/src/assets/<country>/`. Match the name loosely (spaces, dashes and case may differ). If several files fit, ask which one. Search `apps/*/src/content` for the filename to see which pages use it.

2. **Look at it.** Run `view <photo> <outDir>`, with a temporary folder outside the repo as `outDir`, and read the image it writes. It also prints the full photo size, which all coordinates below refer to.

3. **Pick a reference line** that is level or upright in real life, best first:
   - a sea or lake horizon
   - calm waterlines seen straight on
   - building edges, towers or poles near the center of the photo (uprights near the sides lean because of the lens, so don't trust one alone)

   Don't use hills, shorelines, roads, or walls and rooftops seen at an angle: perspective makes them slope. If there is no reliable reference, say so and don't guess an angle.

4. **Measure it.** Zoom in on both ends of the line with `zoom <photo> <x> <y> <width> <height> <outDir>`. Grid labels in the zoomed image are full photo coordinates. Read one point near each end, as far apart as possible, then run `angle <x1> <y1> <x2> <y2>`. It prints the rotation to apply. Negative is counterclockwise. Cross-check with a second reference when there is one.

5. **Decide.**
   - Under about 0.3°: not worth it. Say the photo is fine and stop.
   - 0.3° to 3°: go ahead.
   - Over 3°: check that the tilt isn't deliberate and that the trim doesn't cut off anything important. Ask before replacing.

6. **Make the rotated copy.** Run `rotate <photo> <angle> <outDir>`. It keeps the original proportions and never touches the original. Read the result, then zoom in on the reference line again to confirm it is level. Check the edges for cut-off people, towers or other subjects. To adjust the angle, always rotate the original again, never the rotated copy.

7. **Replace it.** If the user only asked for an opinion, give it and ask before replacing. If they asked to straighten the photo, run `replace <photo> <rotatedCopy> <outDir>`. It saves a backup of the original in `outDir` first. Keep the same filename so no page needs editing.

8. **Report briefly:** the angle and direction, what you used as a reference, the new size, which pages use the photo, and where the backup is. Mention that the backup folder is temporary. Don't commit unless asked.

Do one photo at a time, with its own angle. Don't change colors, exposure or anything else in the photo.
