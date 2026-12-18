export default [
 {
  "title": "Name the sides from θ",
  "text": "Stand at the marked angle θ. The hypotenuse faces the right angle. The opposite leg faces θ; the adjacent leg touches it. Move θ to the other corner and opposite and adjacent swap.",
  "steps": [
   "In the picture θ is at the bottom-left corner: 4 (adjacent), 3 (opposite), 5 (hypotenuse).",
   "The hypotenuse is the longest side: 3² + 4² = 9 + 16 = 25 (hypotenuse squared) = 5².",
   "Move θ to the top corner and the legs swap: 4 (now opposite), 3 (now adjacent), 5 (still the hypotenuse)."
  ],
  "terms": []
 },
 {
  "title": "Pick the ratio, then solve",
  "text": "Name the side you want and the side you know from the angle. The ratio that uses exactly those two is your equation. Unknown on top: multiply. Unknown on the bottom: divide.",
  "steps": [
   "Want: x, opposite the 35° (given angle). Know: 20 (hypotenuse in m). Opposite and hypotenuse → sin.",
   "sin 35° = x ÷ 20 (hypotenuse in m)",
   "x is on top, so multiply: 20 (hypotenuse in m) × sin 35° = 20 × 0.5736 (sine of the angle) ≈ 11.5 (opposite in m)",
   "Unknown on the bottom instead? 11.5 (opposite in m) ÷ sin 35° ≈ 20 (hypotenuse in m) gets the hypotenuse back."
  ],
  "terms": []
 },
 {
  "title": "Half a square",
  "text": "Cut a square with side 1 along its diagonal: two 45-45-90 triangles with legs 1, 1 and hypotenuse √2 (Pythagoras). So sin 45° = cos 45° = 1/√2 = √2/2 and tan 45° = 1.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Standard position",
  "text": "Start on the positive x-axis (east). Positive angles turn counterclockwise, negative angles clockwise. Where the turn stops is the terminal side. Angles can go past 360°: a radar arm keeps spinning.",
  "steps": [
   "The arm points at 135° (arm angle) = 90° (quarter turn to north) + 45° (more into Quadrant II).",
   "Clockwise, −225° lands on the same ray: 360° (full turn) − 225° (clockwise turn) = 135° (arm angle)."
  ],
  "terms": []
 },
 {
  "title": "What a radian is",
  "text": "Wrap the radius around the rim: the angle it covers is 1 radian, about 57.3°. A full turn fits 2π radii of arc, so 360° = 2π radians and 180° = π radians.",
  "steps": [
   "1 radian = 180° ÷ π ≈ 57.3°.",
   "The radius fits around the rim 2π ≈ 6.28 times, so a full turn is 2π radians = 360°."
  ],
  "terms": []
 },
 {
  "title": "Coordinates are trig",
  "text": "Put a right triangle with hypotenuse 1 at the origin. Its legs are cos θ across and sin θ up, so the point at angle θ on the unit circle is (cos θ, sin θ). This works for every angle, not just acute ones.",
  "steps": [
   "On the dial θ = 60° and the hypotenuse is 1.",
   "Across: 1 (hypotenuse) × cos 60° = 1/2 = 0.5 (x-coordinate)",
   "Up: 1 (hypotenuse) × sin 60° = √3/2 ≈ 0.87 (y-coordinate)",
   "So the point is (1/2, √3/2), and (1/2)² + (√3/2)² = 1/4 + 3/4 = 1 ✓",
   "On the axes the points are (1, 0) at 0°, (0, 1) at 90°, (−1, 0) at 180° and (0, −1) at 270°: so cos 90° = 0 and sin 270° = −1. tan θ = y ÷ x has no value at 90° and 270°, where x = 0."
  ],
  "terms": []
 },
 {
  "title": "Unroll the circle",
  "text": "Walk around the unit circle and plot the height sin θ against the angle: a wave that repeats every full turn. Cosine is the same wave started at its peak.",
  "steps": [
   "Read sin at the marks: 0 at 0°, 1 at 90°, 0 at 180°, −1 at 270°, 0 at 360°.",
   "It repeats every turn: sin 390° = sin(390° − 360°) = sin 30° = 1/2",
   "Cosine is the same wave 90° ahead: cos 0° = sin(0° + 90°) = sin 90° = 1"
  ],
  "terms": []
 },
 {
  "title": "Build it from the story",
  "text": "Four numbers make a model. Midline D = (max + min) ÷ 2. Amplitude A = (max − min) ÷ 2. B = 2π ÷ period. Then the start picks the function: at the top use +cos, at the bottom −cos, on the midline going up +sin, on the midline going down −sin.",
  "steps": [
   "An observation wheel rides from 1 m to 21 m, 80 s per turn, and you board at the bottom.",
   "Midline: (21 + 1) ÷ 2 = 11 (midline in m). Amplitude: (21 − 1) ÷ 2 = 10 (amplitude in m).",
   "B = 2π ÷ 80 = π/40, so the bracket is πt/40.",
   "Boarding at the bottom means −cos: h = 11 − 10 cos(πt/40).",
   "Check t = 0: 11 − 10 × 1 = 1 (bottom in m), and t = 40: 11 − 10 × (−1) = 21 (top in m)."
  ],
  "terms": []
 },
 {
  "title": "Flip the sine",
  "text": "csc x = 1 ÷ sin x. Where sin x = 0 (0°, 180°, 360°) there is no value: vertical asymptotes. Where sin x = ±1 (90°, 270°) the flip is ±1 too: the turning points. Small heights flip to big ones, so the branches open away from the axis and never take a value strictly between −1 and 1. It repeats every 360°.",
  "steps": [
   "sin 90° = 1, so csc 90° = 1 ÷ 1 = 1: the low point of the upper branch.",
   "sin 30° = 1/2, so csc 30° = 1 ÷ (1/2) = 2.",
   "sin 270° = −1, so csc 270° = 1 ÷ (−1) = −1: the high point of the lower branch.",
   "sin 180° = 0 and 1 ÷ 0 has no value: the dashed line at 180° is an asymptote."
  ],
  "terms": []
 },
 {
  "title": "Angle out",
  "text": "sin 30° = 1/2 takes an angle and gives a ratio. sin⁻¹(1/2) = 30° runs backwards: ratio in, angle out. The −1 means inverse function, not reciprocal; 1 ÷ sin θ is csc θ.",
  "steps": [
   "In radians it is the same angle: sin⁻¹(1/2) = 30° = π/6.",
   "sin⁻¹ is also written arcsin, so arcsin(1/2) = 30° too; likewise arccos and arctan.",
   "sin and cos never leave −1 to 1, so sin⁻¹ and cos⁻¹ only accept inputs from −1 to 1: cos⁻¹(1.2) has no answer. tan⁻¹ accepts any number."
  ],
  "terms": []
 },
 {
  "title": "Pythagoras on the circle",
  "text": "The point (cos θ, sin θ) is 1 unit from the origin, so cos²θ + sin²θ = 1 for every angle. Divide by cos²θ: 1 + tan²θ = sec²θ. Divide by sin²θ: cot²θ + 1 = csc²θ.",
  "steps": [
   "On the dial θ = 135°: the point is (−√2/2, √2/2) ≈ (−0.707, 0.707).",
   "(−√2/2)² + (√2/2)² = 2/4 + 2/4 = 1 ✓",
   "1 + tan²135° = 1 + (−1)² = 2, and sec²135° = 1 ÷ 0.5 = 2 ✓"
  ],
  "terms": []
 },
 {
  "title": "Trig does not distribute",
  "text": "On the unit circle, sin is the height of the point. At 30° the height is 0.5, at 60° about 0.87, and at 30° + 60° = 90° it is 1, far less than 0.5 + 0.87 ≈ 1.37. Angles add; their sines do not.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Solve cos 2θ for the square",
  "text": "cos 2θ = 1 − 2 sin²θ, so 2 sin²θ = 1 − cos 2θ and sin²θ = (1 − cos 2θ)/2. In the same way cos 2θ = 2 cos²θ − 1 gives cos²θ = (1 + cos 2θ)/2. The square becomes a plain cosine of the doubled angle: sin²x is a wave of half the height around y = 1/2.",
  "steps": [
   "Check at θ = 30°: sin 30° = 1/2, so sin²30° = (1/2)² = 1/4.",
   "Formula: (1 − cos 60°)/2 = (1 − 1/2)/2 = 1/4, the same.",
   "cos²30° = (1 + cos 60°)/2 = (1 + 1/2)/2 = 3/4, and 1/4 + 3/4 = 1 as it must.",
   "On the graph sin²x swings from 0 to 1 around y = 1/2, twice as fast as sin x."
  ],
  "terms": []
 },
 {
  "title": "Law of sines",
  "text": "In any triangle, a/sin A = b/sin B = c/sin C: each side over the sine of the angle facing it. Drop a height h from C: h = b sin A = a sin B, which gives the law. Use it when you know a side and its opposite angle. Two angles known (ASA or AAS)? The third is 180° minus the other two, so every side has its partner angle.",
  "steps": [
   "On the picture the dashed h is b sin A seen from A and a sin B seen from B.",
   "Say A = 30°, a = 10 m (a matched pair) and B = 45°. Find b.",
   "b ÷ sin 45° (angle B) = 10 (side a in m) ÷ sin 30° (angle A)",
   "b = 10 (side a in m) × 0.7071 ÷ 0.5 ≈ 14.14 (side b in m), about 14.1 m.",
   "Height check: 14.14 (side b in m) × sin 30° ≈ 7.07 (height h in m) and 10 (side a in m) × sin 45° ≈ 7.07 (height h in m) ✓"
  ],
  "terms": []
 },
 {
  "title": "The height is b sin C",
  "text": "Area = ½ × base × height. Take side a as the base: the height from the top corner is b sin C, so area = ½ab sin C, where C is the angle between sides a and b. An obtuse C gives the same area as its supplement, because sin(180° − C) = sin C.",
  "steps": [
   "In the picture a = 8 and b = 5 meet at C = 30°.",
   "Height: 5 × sin 30° = 5 × 0.5 = 2.5 (height).",
   "Area: 0.5 × 8 × 2.5 = 10 (area).",
   "Open C to 150°: sin 150° = sin 30° = 0.5, so the area is 0.5 × 8 × 5 × 0.5 = 10 again.",
   "Backwards: an area of 10 from these sides means sin C = 2 × 10 ÷ (8 × 5) = 0.5, so C is 30° or 150°. Both fit in a triangle."
  ],
  "terms": []
 },
 {
  "title": "From north, clockwise",
  "text": "A bearing is measured from north, turning clockwise, and written with three figures: east is 090°, south 180°, west 270°. 040° can also be written N 40° E. Standard position starts at east and turns counterclockwise, so the standard angle is 90° − bearing (add 360° if that is negative). To come straight back, add or subtract 180°: the back bearing.",
  "steps": [
   "On the compass the arrow is 040° = N 40° E: face north and turn 40° toward east.",
   "Standard angle: 90° − 40° = 50° (from east, counterclockwise).",
   "Bearing 210°: 90° − 210° = −120°, and −120° + 360° = 240° (standard angle).",
   "In compass form 210° is S 30° W: face south (180°), then turn 30° toward west. Likewise S 30° E = 180° − 30° = 150° and N 30° W = 360° − 30° = 330°.",
   "The way back from 040° is 40° + 180° = 220° (back bearing)."
  ],
  "terms": []
 },
 {
  "title": "Isolate, reference, place",
  "text": "Solve 2 sin x + 1 = 0: isolate sin x = −1/2. Reference angle 30°. Sine is negative in Quadrants III and IV, so x = 180° (half turn) + 30° (reference angle) = 210° and x = 360° (full turn) − 30° (reference angle) = 330°.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Every turn, forever",
  "text": "sin x = 1/2 at 30° and 150°, and again after every full turn: x = 30° + 360°k or x = 150° + 360°k, for any whole number k. tan repeats every half turn, so tan x = 1 gives x = 45° + 180°k. In radians, x = π/6 + 2πk. An interval just picks the values of k.",
  "steps": [
   "k = 0: 30° and 150°.",
   "k = 1: 30° + 360° = 390° and 150° + 360° = 510°.",
   "k = −1: 30° − 360° = −330° and 150° − 360° = −210°.",
   "Check: sin 390° = sin(390° − 360°) = sin 30° = 1/2."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases across the whole academy, from SOH-CAH-TOA to general solutions. One helper, used once. Pass at 80% to seat the Angle Core and open the road to Pre-Calculus.",
  "steps": [],
  "terms": []
 }
]
