export default [
 {
  "title": "A number is a point",
  "text": "z = x + iy is the point (x, y): real part across, imaginary part up. Adding complex numbers adds arrows tip to tail, exactly like vectors. Volt draws impedances this way: resistance across, reactance up.",
  "steps": [
   "Z₁ = 3 + 2i is the point (3, 2) and Z₂ = 1 − 4i is the point (1, −4).",
   "Add the parts: (3 + 1) + (2 − 4)i = 4 − 2i.",
   "Arrows: go to (3, 2), then 1 across and 4 down, ending at (4, −2)."
  ],
  "terms": []
 },
 {
  "title": "Length and angle",
  "text": "Any z can be written z = r·e^(iθ): length r = |z| and angle θ. Euler's formula e^(iθ) = cos θ + i sin θ links the two forms.",
  "steps": [
   "z = 1 + i√3: r = √(1² + 3) = √4 = 2.",
   "tan θ = √3 in the first quadrant, so θ = 60°, which is π/3.",
   "Check: 2(cos 60° + i sin 60°) = 2(1/2) + 2(√3/2)i = 1 + i√3.",
   "Half a turn: e^(iπ) = cos π + i sin π = −1."
  ],
  "terms": []
 },
 {
  "title": "A function moves points",
  "text": "w = f(z) sends each point z to a new point w. w = z + c slides everything; w = az turns by the angle of a and stretches by |a|.",
  "steps": [
   "(1 + 3i) + (2 − i) = 3 + 2i, so w = z + (2 − i) slides 1 + 3i to 3 + 2i.",
   "w = iz sends 3 + i to i(3 + i) = 3i + i² = −1 + 3i: a quarter turn.",
   "w = 2z doubles every length and keeps every angle."
  ],
  "terms": []
 },
 {
  "title": "The derivative must agree from every direction",
  "text": "f′(z) = lim (f(z + h) − f(z))/h, where the tiny step h can come from any direction. For z² every direction gives 2z; for z̄ the directions disagree, so z̄ has no derivative anywhere. Continuity is the same idea without dividing: f(z) → f(z₀) from every direction. Polynomials and eᶻ are continuous everywhere, and a fraction wherever its bottom is not 0.",
  "steps": [
   "z²: ((z + h)² − z²)/h = (2zh + h²)/h = 2z + h, which goes to 2z.",
   "0.1/0.1 = 1, so for z̄ a step h = 0.1 across gives h̄/h = 1.",
   "A step h = 0.1i up gives h̄/h = −0.1i/(0.1i) = −1.",
   "Two directions, two answers: z̄ is not differentiable, even though it is continuous.",
   "Where f′ exists, the real rules carry over: (zⁿ)′ = nzⁿ⁻¹, plus sums, products, quotients and the chain rule. So (z³ + 2z)′ = 3z² + 2."
  ],
  "terms": []
 },
 {
  "title": "e^z stretches and turns",
  "text": "e^(x + iy) = eˣ(cos y + i sin y): the real part x sets the length eˣ and the imaginary part y sets the angle. Adding 2πi to z adds a full turn, so e^z repeats with period 2πi.",
  "steps": [
   "z = ln 2 + iπ/2.",
   "Length: e^(ln 2) = 2; angle: π/2, which is 90°.",
   "So e^z = 2(cos 90° + i sin 90°) = 2i.",
   "e^(z + 2πi) = e^z·e^(2πi), and e^(2πi) is 1."
  ],
  "terms": []
 },
 {
  "title": "Integrating along a path",
  "text": "Write the path as z(t); then ∫ f(z) dz = ∫ f(z(t))·z′(t) dt. When f has an antiderivative F, only the ends matter: ∫ f dz = F(end) − F(start). Without one the route can matter: z̄ has no antiderivative.",
  "steps": [
   "Path z(t) = t + it from 0 to 1 + i, so z′(t) = 1 + i.",
   "∫ 2z dz = ∫ from 0 to 1 of 2(1 + i)t·(1 + i) dt = (1 + i)².",
   "Antiderivative check: z² at 1 + i minus z² at 0 gives (1 + i)² = 1 + 2i + i² = 2i.",
   "z̄ on the same straight path: z̄·z′ = (1 − i)t·(1 + i) = 2t, and ∫ from 0 to 1 of 2t dt = 1.",
   "z̄ along the real axis to 1 and then up to 1 + i gives 1/2 + (1/2 + i) = 1 + i instead: a different answer, so the route matters."
  ],
  "terms": []
 },
 {
  "title": "Analytic inside means zero",
  "text": "Cauchy's theorem: if f is analytic on and inside a closed loop, ∮ f dz = 0. Only singular points make loop integrals non-zero, so a loop can be reshaped freely as long as it crosses none.",
  "steps": [
   "∮ eᶻ dz round |z| = 1: eᶻ is analytic everywhere, so 0.",
   "|3 − 0| = 3, more than the radius 2, so for ∮ dz/(z − 3) round |z| = 2 the singular point is outside: 0.",
   "∮ dz/(z − 1) round |z| = 2: 1 is inside, so 2πi, the same as round a tiny circle about 1."
  ],
  "terms": []
 },
 {
  "title": "Triangle and M·L bounds",
  "text": "Arrows added tip to tail make a triangle, so |z₁ + z₂| ≤ |z₁| + |z₂|, and the other way round |z₁ + z₂| ≥ ||z₁| − |z₂||. For integrals: if |f| ≤ M along a path of length L, then |∫ f dz| ≤ M·L.",
  "steps": [
   "|3 + 4i| = 5 and |−3i| = 3, so |(3 + 4i) + (−3i)| lies between 5 − 3 = 2 and 5 + 3 = 8; in fact |3 + i| = √10 ≈ 3.16.",
   "On |z| = 3: |z² + 1| ≥ 9 − 1 = 8, so |1/(z² + 1)| ≤ 1/8.",
   "The circle has length L = 2π × 3 = 6π, so |∮ dz/(z² + 1)| ≤ 6π/8 = 3π/4.",
   "The true value is 0: 1/(z² + 1) = (1/(2i))(1/(z − i) − 1/(z + i)), and the two key integrals cancel. A bound is not the value."
  ],
  "terms": []
 },
 {
  "title": "Series in the plane",
  "text": "Taylor series work for complex z: eᶻ = 1 + z + z²/2! + z³/3! + …, sin z = z − z³/3! + z⁵/5! − …, cos z = 1 − z²/2! + z⁴/4! − …, and 1/(1 − z) = 1 + z + z² + … when |z| < 1.",
  "steps": [
   "At z = 1/2: 1 + 1/2 + 1/4 + 1/8 + … = 1/(1 − 1/2) = 2.",
   "At z = i/2: 1/(1 − i/2) = 2/(2 − i) = 2(2 + i)/5 = 0.8 + 0.4i.",
   "At z = 2 the series 1 + 2 + 4 + 8 + … blows up because |z| > 1.",
   "sin z keeps the odd powers of eᶻ's series and cos z the even ones, with signs + − + …: (e^(iz) − e^(−iz))/(2i) cancels the even powers.",
   "So sin z/z³ = (z − z³/6 + …)/z³ = 1/z² − 1/6 + …, and 1 − cos z = z²/2 − z⁴/24 + …."
  ],
  "terms": []
 },
 {
  "title": "Three kinds of singular point",
  "text": "Removable: the Laurent series has no negative powers. Pole of order m: the negative powers stop at (z − a)⁻ᵐ. Essential: infinitely many negative powers.",
  "steps": [
   "Removable: sin z/z = (z − z³/6 + …)/z = 1 − z²/6 + …",
   "1/(z − 2)³ has a pole of order 3 at 2, and it blows up fast: 1/(0.1)³ = 1000, so at z = 2.1 it is already 1000.",
   "Essential: e^(1/z) = 1 + 1/z + 1/(2z²) + … never stops."
  ],
  "terms": []
 },
 {
  "title": "Close the contour",
  "text": "To find ∫ f(x) dx over the whole real line, add a big semicircle in the upper half-plane. If the bottom degree beats the top by 2 or more, the semicircle adds nothing as it grows, so the real integral is 2πi × (residues above the axis).",
  "steps": [
   "∫ dx/(x² + 1): the poles are ±i, and only i is above the axis.",
   "Res at i is 1/(2i), so the integral is 2πi × 1/(2i) = π.",
   "π × 10 = 10π is the arc's length L when R = 10, and M = 1/(10² − 1) = 1/99 there, so by M·L the arc gives at most 10π/99 ≈ 0.32; it shrinks as R grows."
  ],
  "terms": []
 },
 {
  "title": "Angles survive",
  "text": "Where f′(z₀) ≠ 0, an analytic map turns every direction at z₀ by the same angle and stretches by the same factor |f′(z₀)|, so angles between curves are kept. Where f′ = 0 they are not: w = z² doubles angles at 0.",
  "steps": [
   "w = z² at z₀ = 1 + i: f′ = 2(1 + i) = 2 + 2i, not 0, so angles are kept there.",
   "Every tiny arrow at 1 + i turns by 45° and stretches by |2 + 2i| = √(4 + 4) = 2√2.",
   "At 0, f′(0) is 0: two rays at 45° become rays at 2 × 45°, which is 90°."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases, thirty prompts across every chapter: the plane, analytic functions, integrals and bounds, series and residues, and maps. One helper, 80% to pass. Before each one, ask where the singular points are.",
  "steps": [],
  "terms": []
 }
]
