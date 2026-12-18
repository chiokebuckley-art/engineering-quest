export default [
 {
  "title": "Points and distance in space",
  "text": "A third axis, z, points up out of the floor. Distance is Pythagoras twice: across, along and up. A drone flying from A = (1, 2, 0) to B = (3, 5, 6) moves B − A = (2, 3, 6).",
  "steps": [
   "B − A = (3 − 1, 5 − 2, 6 − 0) = (2, 3, 6).",
   "2² + 3² + 6² = 4 + 9 + 36 = 49",
   "Distance = √49 = 7 (metres)."
  ],
  "terms": []
 },
 {
  "title": "A line is a point plus a direction",
  "text": "A line in space is r(t) = P + t·d: start at the point P and move t steps along the direction d. For the line through A and B use d = B − A; then 0 ≤ t ≤ 1 is the segment from A to B, and t = 1/2 is its midpoint. Cable from A = (1, 0, 2) to B = (3, 4, 0):",
  "steps": [
   "3 − 1 = 2, 4 − 0 = 4 and 0 − 2 = −2, so d = B − A = (2, 4, −2).",
   "r(t) = (1 + 2t, 4t, 2 − 2t).",
   "Midpoint, t = 1/2: (1 + 1, 2, 2 − 1) = (2, 2, 1).",
   "Solve each part for t to get the symmetric form (x − 1)/2 = y/4 = (z − 2)/(−2)."
  ],
  "terms": []
 },
 {
  "title": "A path is a moving vector",
  "text": "r(t) = (x(t), y(t)) gives a point for every time t. Ada's drone flies r(t) = (2t, 4 − t²).",
  "steps": [
   "2 × 0 = 0 across and 4 − 0² = 4 up: at t = 0 the drone is at (0, 4).",
   "2 × 1 = 2 across and 4 − 1² = 3 up: at t = 1 it is at (2, 3).",
   "2 × 2 = 4 across and 4 − 2² = 0 up: at t = 2 it lands at (4, 0)."
  ],
  "terms": []
 },
 {
  "title": "Arc length when the speed changes",
  "text": "Arc length is L = ∫ |r′(t)| dt: add up the speed. When the speed changes along the way you must really integrate it. The cable r(t) = (6t, 3t², t³) from t = 0 to t = 2:",
  "steps": [
   "r′(t) = (6, 6t, 3t²).",
   "|r′|² = 36 + 36t² + 9t⁴ = (6 + 3t²)², so the speed is 6 + 3t²: 6 at the start, 18 at t = 2.",
   "6 × 2 + 2³ = 12 + 8 = 20 is ∫₀² (6 + 3t²) dt, the length.",
   "The starting speed times the time would give only 6 × 2 = 12."
  ],
  "terms": []
 },
 {
  "title": "One height for every point",
  "text": "A function of two variables gives a height z for every point (x, y) of the floor: a surface. Ada's hill is f(x, y) = 25 − x² − y².",
  "steps": [
   "f(3, 4) = 25 − 3² − 4², and 25 − 9 − 16 = 0: the foot of the hill.",
   "f(1, 2) = 25 − 1² − 2², and 25 − 1 − 4 = 20: high up the slope.",
   "f(0, 0) = 25: the summit."
  ],
  "terms": []
 },
 {
  "title": "Traces: slice it three ways",
  "text": "To see a surface in x, y and z, slice it. z = k gives a horizontal trace (a contour); x = k or y = k gives a vertical one. Put the number in for the letter everywhere, squares too. The bowl z = x² + y²:",
  "steps": [
   "2² = 4, so the trace z = 4 is the circle x² + y² = 4 of radius 2.",
   "z = 9 gives a circle of radius 3: the circles grow as you go up.",
   "y = 0 gives z = x² + 0² = x², a parabola, and x = 1 gives z = 1 + y², a parabola too.",
   "Circles across, parabolas up and down: a bowl, the paraboloid."
  ],
  "terms": []
 },
 {
  "title": "Where can you stand? Domains",
  "text": "The domain of f(x, y) is every point where the formula makes sense: no square root of a negative, no log of zero or less, no division by zero. Draw it as a region on the floor.",
  "steps": [
   "√(9 − x² − y²) needs 9 − x² − y² ≥ 0, so x² + y² ≤ 9: the disk of radius 3, edge included.",
   "ln(y − x) needs y − x > 0: the points above the line y = x, the line left out.",
   "1/(x − y) works everywhere except on the line y = x.",
   "At (1, 2): 9 − 1² − 2² = 9 − 1 − 4 = 4, and √4 = 2, so (1, 2) is in the first domain."
  ],
  "terms": []
 },
 {
  "title": "Freeze one variable",
  "text": "∂f/∂x is an ordinary derivative in x with y frozen as a number. For f(x, y) = x²y + 3y², the term x²y has y as a constant factor and 3y² has no x at all.",
  "steps": [
   "∂f/∂x = 2xy (and 3y² gives 0).",
   "∂f/∂y = x² + 6y.",
   "At (2, 1): ∂f/∂x is 2 × 2 × 1 = 4, and ∂f/∂y is 2² + 6 × 1 = 10."
  ],
  "terms": []
 },
 {
  "title": "The gradient points uphill",
  "text": "∇f = (f_x, f_y) is an arrow on the floor. It points the steepest way up, crosses the contours at right angles, and its length is the steepest slope. Take f = x² + 2y² at (1, 1).",
  "steps": [
   "f_x = 2x and f_y = 4y.",
   "At (1, 1): 2 × 1 = 2 and 4 × 1 = 4, so ∇f = (2, 4).",
   "Steepest slope: √(2² + 4²) = √20 ≈ 4.47."
  ],
  "terms": []
 },
 {
  "title": "Tangent plane and differentials",
  "text": "Near (a, b) a smooth surface (one with continuous partials) is almost its tangent plane, so a small change is dz ≈ f_x dx + f_y dy: the differential. For the largest possible error, add the sizes of the terms: errors can pile up, so never count on them cancelling. Brick's crate V = lwh is 10 × 5 × 2 m, each edge within ±0.1 m:",
  "steps": [
   "V_l = wh = 10, V_w = lh = 20 and V_h = lw = 50.",
   "dV = 10(0.1) + 20(0.1) + 50(0.1) = 1 + 2 + 5 = 8.",
   "So V = 100 m³, give or take about 8 m³.",
   "Exact check: 10.1 × 5.1 × 2.1 = 108.171, about 8.2 more than 100."
  ],
  "terms": []
 },
 {
  "title": "Flat in every direction",
  "text": "At a peak, pit or saddle both partial derivatives are 0. For f = x² + y² − 4x + 2y, solve f_x = 0 and f_y = 0 together.",
  "steps": [
   "f_x = 2x − 4 = 0, so x = 2.",
   "f_y = 2y + 2 = 0, so y = −1.",
   "f(2, −1) = 2² + (−1)² − 4 × 2 + 2 × (−1) = −5."
  ],
  "terms": []
 },
 {
  "title": "Volume = add up height × area",
  "text": "∬ f dA adds tiny columns of height f over a region. Over a rectangle, integrate in x with y frozen, then in y. Take f = 6 − x − y over 0 ≤ x ≤ 2, 0 ≤ y ≤ 2.",
  "steps": [
   "Inner: 6 × 2 − 2²/2 − 2y, which is 10 − 2y.",
   "Outer: 10 × 2 − 2² = 20 − 4 = 16.",
   "Check with the centre: height 6 − 1 − 1 = 4, times area 2 × 2 = 4: 4 × 4 = 16.",
   "16 ÷ 4 = 4 is the average height: f_avg = (1/Area)∬ f dA, volume ÷ area. For a flat top it is the height at the centre."
  ],
  "terms": []
 },
 {
  "title": "Totals and averages from a density",
  "text": "A plate with density ρ(x, y) kg/m² has mass m = ∬ ρ dA: add up density times tiny areas. The average of any f over a region is f_avg = (1/Area)∬ f dA. A plate 0 ≤ x ≤ 2, 0 ≤ y ≤ 3 with ρ = 1 + y:",
  "steps": [
   "Inner, y from 0 to 3: 3 + 3²/2 = 3 + 4.5 = 7.5.",
   "Outer, x from 0 to 2: 7.5 × 2 = 15, so m = 15 kg.",
   "The area is 2 × 3 = 6 m², so the average density is 15 ÷ 6 = 2.5 kg/m², the density at the middle height y = 1.5."
  ],
  "terms": []
 },
 {
  "title": "Mass = density × volume, added up",
  "text": "∭ ρ dV adds tiny cubes of mass. In a box with density ρ = 1 + z, integrate in z first, then multiply by the floor area. Box: 2 × 3 × 2.",
  "steps": [
   "z part: 2 + 2²/2 = 4.",
   "Floor area: 2 × 3 = 6.",
   "Mass: 4 × 2 × 3 = 24.",
   "24 ÷ 12 = 2 is the average density: mass ÷ volume, (1/V)∭ ρ dV.",
   "A slanted roof: the corner x, y, z ≥ 0, x + y + z ≤ 1 is ∫₀¹ ∫₀^(1−x) ∫₀^(1−x−y) dz dy dx = 1/6. With intercepts a, b and c it is abc/6: a third of the base ab/2 times the height c."
  ],
  "terms": []
 },
 {
  "title": "A map stretches area",
  "text": "A substitution x = x(u, v), y = y(u, v) maps each little du × dv square to a little parallelogram. Its area factor is the Jacobian J = x_u·y_v − x_v·y_u, the ad − bc of Linear Algebra, so dA = |J| du dv. Brick's press x = 2u + v, y = u + 3v:",
  "steps": [
   "x_u = 2, x_v = 1, y_u = 1 and y_v = 3.",
   "2 × 3 − 1 × 1 = 6 − 1 = 5 is J.",
   "Every square unit of (u, v) plate comes out as 5 square units: a 4 cm² plate leaves as 4 × 5 = 20 cm².",
   "A negative J only means the plate is flipped over: area always uses |J|."
  ],
  "terms": []
 },
 {
  "title": "An arrow at every point",
  "text": "A vector field F(x, y) = (P, Q) attaches an arrow to every point: wind, water, force. For F = (−y, x) the arrows circle the origin.",
  "steps": [
   "At (2, 0): F = (0, 2), straight up; its length is √(0² + 2²) = 2.",
   "At (1, 1): F = (−1, 1), length √(1 + 1) = √2.",
   "Arrows grow with distance from the origin."
  ],
  "terms": []
 },
 {
  "title": "Work = ∫ F · dr",
  "text": "Work adds force times displacement along the path: W = ∫ F · dr. For a straight path in a constant force, it is just F · (B − A). For a curve, parametrize: W = ∫ F(r(t)) · r′(t) dt.",
  "steps": [
   "2 × 3 + 1 × 4 = 10 for F = (2, 1) from A = (0, 0) to B = (3, 4).",
   "Curve r(t) = (t, t²) in F = (x, 0): F · r′ = t × 1 + 0 × 2t = t.",
   "∫₀² t dt = 2²/2 = 2.",
   "A straight segment from A to B is r(t) = A + t(B − A), 0 ≤ t ≤ 1, so r′ = B − A. For F = (y, x) from (0, 0) to (2, 2): r(t) = (2t, 2t), F(r(t)) = (2t, 2t), F · r′ = 2t × 2 + 2t × 2 = 8t, and ∫₀¹ 8t dt = 8/2 = 4.",
   "Walk any path backwards and every dr flips, so the work changes sign: from B back to A it is −10."
  ],
  "terms": []
 },
 {
  "title": "Circulation = total spin inside",
  "text": "Green's theorem: ∮ P dx + Q dy = ∬ (Q_x − P_y) dA, for a counterclockwise loop. Walk around the unit square in F = (−y, x) and compare.",
  "steps": [
   "Edges: bottom 0, right 1, top 1, left 0.",
   "0 + 1 + 1 + 0 = 2 around the loop.",
   "Inside: Q_x − P_y = 1 − (−1) = 2, and 2 × 1 (area) = 2 ✓",
   "Walk the same loop clockwise and every dr points the other way, so the circulation flips sign: −2 for the unit square. Green's theorem is stated for counterclockwise loops."
  ],
  "terms": []
 },
 {
  "title": "A surface from two parameters",
  "text": "A curve needs one parameter; a surface needs two: r(u, v). Hold one fixed and let the other run, and you draw a grid curve on the surface. Cylinder of radius R: (R cos θ, R sin θ, z). Sphere of radius R: (R sin φ cos θ, R sin φ sin θ, R cos φ). Any graph z = g(x, y): (x, y, g(x, y)).",
  "steps": [
   "Pipe x² + y² = 9: r(θ, z) = (3 cos θ, 3 sin θ, z). Check: 9 cos²θ + 9 sin²θ = 9 × 1 = 9 ✓.",
   "Fix z = 2 and let θ run: a circle at height 2. Fix θ and let z run: a straight line up the side.",
   "Sphere of radius 2 at φ = π/2: (2 cos θ, 2 sin θ, 0), the equator."
  ],
  "terms": []
 },
 {
  "title": "Flux = what flows through",
  "text": "The flux of F through a surface is ∬ F · n dS: only the part of F along the normal n gets through. F = (1, 2, 3) through the 2 × 2 square in the plane z = 0, with n = (0, 0, 1):",
  "steps": [
   "F · n = 3, the up-component.",
   "3 × 2 × 2 = 12 units of flow per second cross the square.",
   "Stand the square on its side, normal (1, 0, 0), and only 1 × 4 = 4 crosses."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases, thirty prompts across every chapter: space and motion, surfaces and slopes, integrals, fields and theorems, and transfer. One helper, 80% to pass. Before each one, ask: what is being measured, and along what, over what, or through what?",
  "steps": [],
  "terms": []
 }
]
