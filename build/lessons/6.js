export default [
 {
  "title": "Chains and switches",
  "text": "f(g(x)) feeds x into g first, then g’s output into f: with f(x) = x + 3 and g(x) = 2x, f(g(x)) = 2x + 3 but g(f(x)) = 2x + 6, so order matters. A piecewise machine switches rule at a boundary; the solid dot owns the boundary, the open dot does not.",
  "steps": [
   "g(4) = 2 × 4 = 8 (output of g), then f(8) = 8 + 3 = 11 (final output).",
   "Other order: f(4) = 4 + 3 = 7 (output of f), then g(7) = 2 × 7 = 14 (final output). Not the same.",
   "The graph is a different rule, h: h(x) is x + 1 left of 1 and 4 − x right of 1.",
   "At the boundary x = 1 (switch point): 1 + 1 = 2 (solid dot, owned) but 4 − 1 = 3 (open dot, not owned), so h(1) = 2."
  ],
  "terms": []
 },
 {
  "title": "Zeros come from factors",
  "text": "f(x) = (x − 2)(x + 3) is zero when a factor is zero: x = 2 or x = −3. The sign inside the bracket is the opposite of the zero. A squared factor (x − 2)² touches the axis and turns back instead of crossing.",
  "steps": [
   "Set each factor to zero: x − 2 = 0 gives x = 2, and x + 3 = 0 gives x = −3.",
   "Check: f(2) = (2 − 2)(2 + 3) = 0 × 5 = 0.",
   "Check: f(−3) = (−3 − 2)(−3 + 3) = −5 × 0 = 0.",
   "On the graph the curve crosses at the labelled 2 and −3; between them f(0) = (0 − 2)(0 + 3) = −6, so it dips below."
  ],
  "terms": []
 },
 {
  "title": "Hole or wall?",
  "text": "Factor top and bottom. A factor that cancels leaves a hole: one missing point. A factor left on the bottom makes a vertical asymptote: the graph shoots off to ±∞ there. Try a number just left and just right of the wall to see which way it runs on each side.",
  "steps": [
   "Cancel (x − 2): what is left is 1/(x + 1), except at x = 2.",
   "Hole height: 1/(2 + 1) = 1/3, so the point (2, 1/3) is missing.",
   "Wall: x + 1 = 0 at x = −1, where the top is −1 − 2 = −3, not 0.",
   "Near the wall: 1/(−0.9 + 1) = 1/0.1 = 10 at x = −0.9, and 100 at x = −0.99.",
   "From the left, x = −1.1 gives 1/(−1.1 + 1) = 1/(−0.1) = −10: the graph dives to −∞ on that side."
  ],
  "terms": []
 },
 {
  "title": "Multiply, don’t add",
  "text": "Exponential change multiplies by the same factor each step: N = N₀·bᵗ. Doubling 5 → 10 → 20 → 40, not 5 → 10 → 15. A half-life multiplies by 1/2 each period. Money compounds the same way: A = P(1 + r/n)^(nt) for n compoundings a year, or A = Pe^(rt) when it compounds continuously.",
  "steps": [
   "5 (start) × 2 (growth factor) = 10, 10 × 2 = 20, 20 × 2 = 40 (count at the last column): each column is the one before, × 2.",
   "In one go: 5 × 2³ = 5 × 8 = 40 (count) at t = 3 (steps), the last column.",
   "Adding 5 each step would give only 5 + 3 × 5 = 20 (count) at t = 3 (steps).",
   "Half-life instead: 40 × 1/2 = 20 (count) after one period, 20 × 1/2 = 10 (count) after two.",
   "Savings: 1000 coins at 6% a year compounded monthly for 2 years grow to 1000 × (1 + 0.06/12)²⁴ ≈ 1127.16 coins; compounded continuously, 1000e^(0.06 × 2) ≈ 1127.50."
  ],
  "terms": []
 },
 {
  "title": "Radians: angle as distance",
  "text": "On a circle of radius 1, an angle of t radians walks a distance t around the edge (half a turn is π). cos t and sin t are the x and y of the point you reach, and x² + y² = 1 gives cos²t + sin²t = 1 for every t. Cos does not distribute: cos(π/2 + π/2) = cos π = −1, but cos π/2 + cos π/2 = 0.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Distance and direction",
  "text": "Polar (r, θ): go r units from the origin in direction θ (anticlockwise from the positive x-axis). Convert with x = r cos θ, y = r sin θ; back with r = √(x² + y²) and the angle from the quadrant.",
  "steps": [
   "Across: 4 cos(π/2) = 4 × 0 = 0.",
   "Up: 4 sin(π/2) = 4 × 1 = 4.",
   "So (r, θ) = (4, π/2) lands on (0, 4), the tip of the arrow.",
   "Back again: √(0² + 4²) = √16 = 4 = r, and straight up means θ = π/2."
  ],
  "terms": []
 },
 {
  "title": "Complex numbers as arrows",
  "text": "a + bi is the point (a, b). In polar form r(cos θ + i sin θ), multiplying multiplies the lengths and ADDS the angles. Multiplying by i turns a quarter turn.",
  "steps": [
   "1 + i√3 is the point (1, √3).",
   "Length: √(1² + (√3)²) = √(1 + 3) = √4 = 2 = r.",
   "Angle: tan θ = √3/1 = √3 in quadrant I, so θ = π/3.",
   "Times i (length 1, angle π/2): lengths 2 × 1 = 2, angles π/3 + π/2 = 5π/6, a quarter turn more.",
   "Check: i(1 + i√3) = i + i²√3 = −√3 + i, the point (−√3, 1)."
  ],
  "terms": []
 },
 {
  "title": "Tip to tail",
  "text": "A vector ⟨a, b⟩ is a move: a across, b up. To add, put the tail of v on the tip of u; the sum goes from start to finish. In components: add x with x, y with y. A number stretches a vector: 2u doubles both parts (same direction, twice as long), and −u is u reversed. Subtract by adding the reverse: u − v = u + (−v). The move from P to Q is PQ = Q − P: end minus start.",
  "steps": [
   "Across: 3 + (−1) = 2. Up: 1 + 3 = 4.",
   "So u + v = ⟨2, 4⟩.",
   "On the plot: u ends at (3, 1); v starts there and ends at (3 − 1, 1 + 3), which is (2, 4), the tip of the sum.",
   "Order does not matter: −1 + 3 = 2 and 3 + 1 = 4, so v + u = ⟨2, 4⟩ too.",
   "2u = ⟨2 × 3, 2 × 1⟩ = ⟨6, 2⟩: twice as long, same direction. −v = ⟨1, −3⟩ points the other way.",
   "u − v = u + (−v) = ⟨3 − (−1), 1 − 3⟩ = ⟨4, −2⟩.",
   "From P(1, 2) to Q(4, 0): PQ = ⟨4 − 1, 0 − 2⟩ = ⟨3, −2⟩, end minus start."
  ],
  "terms": []
 },
 {
  "title": "Rows that keep the answer",
  "text": "Write each equation as a row: its x, y and z coefficients, then its right side. That is the augmented matrix [A | b]. Three row moves never change the solutions: swap two rows, multiply a row by a non-zero number, or add a multiple of one row to another. Use them to clear everything below the diagonal into a staircase, then back-substitute from the bottom row up. A last row [0 0 0 | 4] says 0 = 4: no solution. A last row [0 0 0 | 0] says nothing new: infinitely many.",
  "steps": [
   "x + y + z = 6, 2x + 3y + z = 11 and x − y + 2z = 5 give the rows [1 1 1 | 6], [2 3 1 | 11], [1 −1 2 | 5].",
   "R₂ − 2R₁ gives [0 1 −1 | −1]; R₃ − R₁ gives [0 −2 1 | −1].",
   "R₃ + 2R₂ gives [0 0 −1 | −3], so z = 3.",
   "Climb back: y − 3 = −1, so y = 2; then x + 2 + 3 = 6, so x = 1.",
   "Check the second equation: 2 × 1 + 3 × 2 + 3 = 11."
  ],
  "terms": []
 },
 {
  "title": "One clock, two coordinates",
  "text": "x = 2t − 1, y = 3 − t: at t = 2 the rover is at (3, 1). The same t goes into both equations; t is the clock, not a coordinate.",
  "steps": [
   "Clock at 1: 2 × 1 − 1 = 1 across, 3 − 1 = 2 up, so (1, 2).",
   "Clock at 2: 2 × 2 − 1 = 3 across, 3 − 2 = 1 up, so (3, 1).",
   "Each table row is one tick: the same t goes into both columns."
  ],
  "terms": []
 },
 {
  "title": "Add or multiply?",
  "text": "Arithmetic: add the same d each time (5, 8, 11, …; aₙ = a₁ + (n − 1)d). Geometric: multiply by the same r (3, 6, 12, …; aₙ = a₁·rⁿ⁻¹). There are n − 1 steps from term 1 to term n. A recursive rule builds each term from the one before it, where aₙ₋₁ means the term just before aₙ: aₙ = aₙ₋₁ + 3 with a₁ = 2 gives 2, 5, 8, …; aₙ = 2aₙ₋₁ multiplies; and aₙ = aₙ₋₁ + aₙ₋₂ needs two starting terms.",
  "steps": [
   "The dots are 2, 5, 8, 11: each is 3 higher, so d = 3.",
   "4th term: 2 + (4 − 1) × 3 = 2 + 9 = 11, the top dot.",
   "10th term: 2 + (10 − 1) × 3 = 2 + 27 = 29.",
   "Geometric 3, 6, 12, …: × 2 each time, so the 5th term is 3 × 2⁴ = 3 × 16 = 48.",
   "Recursive: a₂ = a₁ + 3 = 2 + 3 = 5, then a₃ = a₂ + 3 = 5 + 3 = 8.",
   "Backwards: 29 = 2 + (n − 1) × 3 means n − 1 = 27 ÷ 3 = 9, so 29 is term 10."
  ],
  "terms": [
   [
    "sequence",
    "Order matters: 1, 2, 3 and 3, 2, 1 are different sequences. Many school sequences follow a rule, like add 3, but the noon temperatures for a week, listed in order, are a sequence too, even with no rule."
   ],
   [
    "arithmetic sequence",
    "The amount added each time is the common difference: +3 in 4, 7, 10, 13 and −5 in 20, 15, 10. To jump ahead, add the difference (n − 1) times: the 10th term of 4, 7, 10, … is 4 + 9 × 3 = 31."
   ]
  ]
 },
 {
  "title": "Multiply the choices",
  "text": "If one choice can be made in m ways and the next in n ways, together they can be made in m × n ways: the counting principle. Each level of a tree multiplies the branches. n! (n factorial) = n × (n − 1) × … × 1 counts the ways to line up n different things.",
  "steps": [
   "3 bolt sizes, 4 metals and 2 coatings: 3 × 4 × 2 = 24 different bolts.",
   "A 4-digit code with repeats allowed: 10 × 10 × 10 × 10 = 10,000 codes.",
   "Line up 4 drones: 4 × 3 × 2 × 1 = 24 orders, so 4! = 24."
  ],
  "terms": []
 },
 {
  "title": "Circles",
  "text": "(x − h)² + (y − k)² = r²: centre (h, k), radius r. (x + 3)² means h = −3. The right side is r², so = 25 means r = 5. General form? Complete the square first.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Slide the centre",
  "text": "Replace x by x − h and y by y − k, and every point of a conic slides by (h, k). (x − 2)²/9 + (y + 1)²/4 = 1 is the ellipse x²/9 + y²/4 = 1 moved to centre (2, −1). Everything moves with it: vertices, foci and asymptotes. (x + 2) means h = −2: a slide to the LEFT.",
  "steps": [
   "(x − 2) gives h = 2, and (y + 1) = (y − (−1)) gives k = −1: centre (2, −1).",
   "Centred at the origin, the vertices would be (±3, 0), since √9 = 3.",
   "Slide them by (2, −1): (2 + 3, −1) = (5, −1) and (2 − 3, −1) = (−1, −1).",
   "Check (5, −1): (5 − 2)²/9 + (−1 + 1)²/4 = 9/9 + 0 = 1."
  ],
  "terms": []
 },
 {
  "title": "Where is it heading?",
  "text": "f(x) = (x² − 4)/(x − 2) has no value at 2 (0/0), but at 1.9, 1.99, 2.01 it gives 3.9, 3.99, 4.01. It heads to 4: the limit is 4. A limit is about the approach, not the value at the point.",
  "steps": [
   "Factor: x² − 4 = (x − 2)(x + 2), so away from 2, f(x) = x + 2.",
   "At 1.9: 1.9 + 2 = 3.9. At 1.99: 1.99 + 2 = 3.99. These are the table rows.",
   "Heading into 2: 2 + 2 = 4, the limit.",
   "At 2 itself, (2² − 4)/(2 − 2) is 0/0: no value, just a hole at (2, 4)."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases across the whole academy, one helper you may use once. Pass at 80% or better. Every chapter must already be mastered.",
  "steps": [],
  "terms": []
 }
]
