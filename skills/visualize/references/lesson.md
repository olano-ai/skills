# Write and draw a lesson

### Bring your own scene

Use `"view": "scene"` when no built-in view shows the mechanism. The lesson keeps the shared model, evidence, undo and follow-up answers, and your scene draws it. `examples/specs/jet-engine.spec.json` with `examples/specs/jet-engine.scene.mjs` is a working pair.

1. Require `visual-plan-v1` and `custom-scene-v1`, use engine `A`, and declare the mechanism facts.
2. List the cameras your steps use and every model value the scene reads under `visual.scene`. The experiment must observe one of those values.
3. Register exactly one scene part per entity, with the same IDs.
4. Steps may set `camera`, `reveal` and `accents`. A step cannot focus on or label a part it hides. Without `camera`, a step uses the first one listed.
5. Give a model value that only drives animation `"readout": false`, so learners do not see it.

```json
"scene": { "cameras": ["hero", "core_burner"], "reads": ["fanSpeed", "burnerGlow"] }
```

```sh
node <skill>/scripts/spec.mjs build examples/specs/jet-engine.spec.json --strict-visual --out dist/jet-engine.html
```

The command loads `<name>.scene.mjs` beside the spec, or the file you name with `--scene`. A spec cannot name code to run. Export `mount(canvas, ctx)` and import `<skill>/src/studio/engine-a.ts` only. The scene's `update(dt, sim)` receives the declared values, and the page stops if the scene reads anything else, or if its parts or cameras differ from the spec.

A scene is code that runs in the reader's browser. Read it before you build or share it. No check can tell that a shape is right, so compare each part and motion with the sources during review.

### Draw something soft and hollow

Boxes and lathed parts suit machines. For a heart, a stomach or a pipe that bulges, describe the shape as a formula that is negative inside, and let the engine build and cut it. These come from `src/studio/engine-a.ts`:

```js
const blood = ellipsoidField([0, 0, 0], [1, 1.4, 1]);
const squeeze = squeezeAround([0, 0, 0], [1, 1.4, 1], 0, 0.7);
const pieces = buildTissue({
  solid: grown(blood, 0.4), hollow: blood,
  min: [-2, -2, -2], max: [2, 2],
  regions: [{ id: "chamber", near: () => 0 }],
  morphs: [squeeze],
});
const weight = weightForVolume(blood, squeeze, [-1, -1.4, -1], [1, 1.4, 1]);
mesh.morphTargetInfluences[0] = weight(leftMl / fullMl);
```

- `buildTissue` cuts everything in front of z = 0 and closes the cut, so the wall's thickness shows. Each region becomes its own part.
- `squeezeAround` shrinks the hollow and keeps the wall's volume, so muscle thickens as it squeezes.
- `weightForVolume` turns a volume from the model into the amount to squeeze. The picture then shows the number on screen.
- `cellStream` fills connected sections with cells, each standing for a set volume. Move volume from one section to the next with `advance`. Negative amounts run backwards, and `backColor` marks what came back.

Keep `cell` near 0.06 and walls at least 0.1 thick, or thin walls get holes. See [the heartbeat](../examples/specs/heartbeat.scene.mjs).

### Draw a travelling wave

`waveSource` remembers what a source has done. `medium` fills a space with grains, and each grain repeats what the source did when the wave now reaching it set out. Change the pitch and new waves follow the old ones outward, as they do in life.

```js
const source = waveSource(reach, slowestSpeed);
const air = medium({ count: 9000, min: [0, -1, -1], max: [reach, 1, 0], color: 0x9db4cc, squeezed: 0x1f4fc4 });
// each frame
source.advance(dt, { frequency, speed, amplitude });
air.follow(source);
```

- Give frequency and speed in the clock and lengths of the drawing. One wave is then `speed / frequency` long.
- `source.at(distance)` gives the movement and the squeeze at one place. Use it to move an eardrum, a float or a marker.
- `slowestSpeed` is the lowest speed you will ever pass, in drawn units. It sets how much history is kept.
- `cutRevolve` turns an outline half way round the x axis and closes the cut, for speakers, bells and lenses.

See [the sound lesson](../examples/specs/sound.scene.mjs).

### Bend light around a black hole

`blackHole` fills the background of a stage. For every pixel it follows one ray of light backwards, around the hole, to the gas or the sky it came from. Turn the camera and the picture changes as it would in life.

```js
const hole = blackHole({ axis: [0.13, 0.98, 0] });
stage.root.add(hole.mesh);
part.add(hole.extent); // tells the page how big the subject is
// each frame
hole.update(dt, { size: 0.46, bend: 1, gas: 1, night, camera: stage.camera });
```

- Distances are in horizon radii, and `size` is how long one is drawn.
- `bend` goes from 0, where light flies straight, to 1, as in life. In between is a morph, not physics.
- `farSide`, `edgeMark` and `shadowMark` point out the back of the gas, the true edge and the dark patch.
- `lightPath(aim, reach)` gives the path of one ray, and `lightBeam` draws it.
- It is for a hole that does not spin, seen from far away with the stage's parallel view.

See [the black hole lesson](../examples/specs/black-hole.scene.mjs).

### Move things along a wire

`wirePath` bends a wire through a list of points, with rounded corners. `chargeFlow` runs evenly spaced beads along it. `conductor` draws a length of wire cut open.

```js
const path = wirePath([[-3, 0, 1], [3, 0, 1], [3, 0, -1], [-3, 0, -1]], 0.2, true); // a closed loop
const flow = chargeFlow(path, { spacing: 0.23, size: 0.06, color: 0x4aa3ff });
const wire = conductor({ length: 4.6, radius: 0.7, atom: 0xc9793f, electron: 0x4aa3ff, sheath: 0x5b6472 });
// each frame
flow.update(dt, speed);
wire.update(dt, { drift: speed / 2, heat: 0.2 });
```

- All beads on one path move together. Use one path for each branch. Where two share a wire, twice as many beads pass.
- Pass `keep` to `flow.update` to hide beads on part of the path.
- Real electrons are far smaller, more numerous and slower than this. Say so in the lesson.
- Set `userData.glows` on a material that gives off light, so the stage keeps its glow when it recolours parts.

See [the electricity lesson](../examples/specs/electricity.scene.mjs).

### Lay out cloth

`cloth` makes one woven sheet. You say where every point goes, as often as you like.

```js
const sheet = cloth({ along: 90, across: 10, color: 0x35517f, thread: 0x8fa9cf, repeat: [40, 7], thickness: 0.1 });
sheet.lay((u, v, out) => out.set(u * 10, 0.05 * Math.sin(u * 9), v * 2)); // u runs along, v across
```

- It has two faces and closed edges, so it casts a shadow and can be seen from the side.
- The page frames the subject by its size, and that follows each new layout.
- It is a picture of cloth. It does not simulate weight, folds or stretch.

In close views, show a shorter piece rather than a bigger one. A model that fills the page ends up behind the words. See [the zipper lesson](../examples/specs/zipper.scene.mjs).

### Join things with arcs

`tile` is a solid block with a name on it. `linkArc` joins two places, and its width shows how much passes along it.

```js
const dog = tile({ text: "dog", width: 1.1, height: 1, color: 0x5d6673 });
const arc = linkArc({ color: 0xf07a2c });
arc.set({ from: [-3, 0.5, 0], to: [2, 0.5, 0], lift: 2.4, width: 0.02 + 0.021 * Math.sqrt(sharePct) });
arc.update(dt, 1.6); // Beads run from start to end. A negative speed turns them around.
```

- Take the width from the model. Use the square root, so that twice the share covers twice the area.
- Call `paint` or `set` with a colour when it stands for something that changes. The stage keeps it.
- Lettering is drawn in the page's own font, and long names shrink to fit.
- Put labels on the arcs rather than the tiles. The space around an arc is usually free.

See [the attention lesson](../examples/specs/attention.scene.mjs).

When the subject is a process with rules, run the real rules in the scene instead of drawing their result. [The cache lesson](../examples/specs/cache.scene.mjs) does this.

When the subject is an amount, draw things a learner can count, such as coins beside a loaf. [The inflation lesson](../examples/specs/inflation.scene.mjs) places many copies of one shape with a single instanced mesh.

For anything that happens between places on Earth, use `globe`, `route` and `groundKm`. Give places in degrees and lengths in kilometers, and the picture keeps the right proportions. [The web request lesson](../examples/specs/web-request.scene.mjs) turns the globe so that the route always faces the learner, and lists every trip in a row below it. When a step is about one part of a process, play only that part, and keep the rest in view.

## Ask what if

A what-if changes one or more controls and shows what follows, one cause at a time. Add `what-ifs-v1` to `requiredCapabilities`:

```json
"whatIfs": [{
  "id": "restricted-air",
  "question": "What if the intake is blocked?",
  "asks": ["airflow is restricted", "block the intake"],
  "set": { "inletBlockedPct": 30 },
  "variant": "blocked",
  "chain": [
    { "observe": "airflowPct", "part": "fan", "moves": "down", "text": "Less air gets in." },
    { "observe": "fuelFlowPct", "part": "combustor", "moves": "down",
      "text": "The control cuts fuel to protect the turbine.",
      "still": "The gas stays within the limit, so the fuel stays as it was." }
  ]
}]
```

- `observe` is a model equation. The page shows its value with and without the change, at the reader's own settings.
- Each link must depend on the link before it through the equations. The first must depend on `set`. The build fails otherwise.
- `moves` says which way the value goes. The build tries every position of the control, and both ends of the others. If the value goes the other way anywhere, the build fails.
- `still` explains a link that can stay the same, such as a limit not yet reached.
- `variant` names a preset with the same settings. It gives readers a button. It opens exactly as written, whatever the reader moved before, with the opening view and labels. It ends when the reader moves to another step, so each step shows what its words say. In a lesson without `whatIfs` or `comparisons`, a chosen preset stays on.
- `callouts` names up to 2 parts while the what-if is open. Without it the opening step's labels stay, so add it when one of those would no longer be true. The reader can still move the slider, so a label must hold at every setting: "Held back here" does, "The fire is out" does not.
- A label can follow the model, here and in steps and comparisons: `"Shakes at {pitchHz}"` shows the slider or reading with its unit. Use it for any number that can change. The build refuses a name that is not a slider or a reading.
- `asks` lists other ways to ask. An open lesson answers those at once.

The chain appears on laptops. Smaller screens show the change in the model without it.

The jet engine lesson is a full example.

## Cue the picture to the words

This copy makes silent lessons: the page shows captions and hides the Sound button. The build may say so; that is expected.

`steps[].cues` keeps the picture in step with the words:

```json
"narration": "Most of the push comes from the fan. Send less air around it and watch.",
"cues": [
  { "say": "the fan", "part": "fan" },
  { "say": "Send less air", "set": { "bypassRatio": 2 } }
]
```

- `say` is a phrase from the narration, in order. The cue fires as the voice reaches it.
- `part` lights up a part. `set` moves a control, and the lesson puts it back when the step ends. If the reader takes the control first, it stays with them.
- A cue cannot move a control that opens a what-if or comparison.
- On the step with the challenge, the cues may not solve it. The build fails if they do.
- If the reader moves a slider while an answer is read out, the voice drops the sentence it was on and goes on with words that hold now.
- Each reading level needs its own cues, because its words come in a different order.


### Play the note you show

A lesson about sound can be heard. Require `tone-v1` and name two values of the model, one in Hz and one in dB:

```json
"tone": { "hz": "pitchHz", "db": "heardDb" }
```

The page plays a pure tone for a moment when either value changes, and at a cue such as `{ "say": "the note A", "hear": true }`. It drops under the voice, follows the Sound button, and stays silent at 0 dB and below. Quiet and loud are closer together than in life, so say so in the lesson.

## Compare two things

A comparison puts a second machine beside the first and says which one wins, on what, and when. Add `comparisons-v1` to `requiredCapabilities`:

```json
"comparisons": [{
  "id": "turboprop",
  "question": "Turbofan or turboprop?",
  "asks": ["compare it with a turboprop"],
  "set": { "turboprop": 1 },
  "variant": "turboprop",
  "camera": "versus",
  "a": "Turbofan", "b": "Turboprop",
  "rows": [
    { "label": "Useful power", "a": "fanUsefulPct", "b": "propUsefulPct", "wins": "b", "better": "higher",
      "holds": "flightKmh < 700", "none": "shock losses", "text": "Faster air carries more energy away." }
  ],
  "verdicts": [
    { "when": "flightKmh < 700", "text": "At this speed the propeller needs less power." },
    { "text": "Up here the casing pays for itself." }
  ]
}]
```

- `a` and `b` in a row are model equations in the same unit. `none` is what to show when a side has no value.
- The build moves every other control through its range. It fails if the named winner loses anywhere its row `holds`, or if a verdict can never appear.
- The scene draws both machines at the same scale and uses the `camera` that fits them.
- A control that only matters here can take `showWhen`. One that readers should never move takes `slider: false`. A switch can name its stops with `"states": ["Closed", "Open"]`, one name for each stop.
- Let equations keep every digit and round only what is shown. A challenge that tests a rounded number can count a near miss, so test the full value, or ask for “more than”.
