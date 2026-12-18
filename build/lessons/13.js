export default [
 {
  "title": "Absolute vs relative error",
  "text": "Ada's navigation computer says the beacon is 245 km away; the surveyed distance is 250 km. The absolute error is the size of the miss. The relative error compares the miss with the true value, so it means the same at any scale.",
  "steps": [
   "Absolute error: 250 − 245 = 5 (km off).",
   "Relative error: 5 ÷ 250 = 0.02, which is 2%.",
   "The same 5 km miss on a 20 km trip: 5 ÷ 20 = 0.25, a 25% error."
  ],
  "terms": [
   [
    "percent error",
    "Percent error tells how far off a measurement or estimate was, compared with the true or reference value. Measure 90 when it is really 100 and you are 10 off: 10/100 = 10% error. The same 10 off on a reference of 1,000 is only 1%."
   ],
   [
    "measurement error",
    "Subtract in this order: measured − reference. A rod measured at 9.7 cm against a 10.0 cm reference has an error of 9.7 − 10.0 = −0.3 cm: the reading is 0.3 cm too low. The absolute error, 0.3 cm, keeps the size and drops the sign."
   ],
   [
    "accuracy",
    "Accuracy compares a reading with the true or reference value. If a gauge block is 4.00 cm, a reading of 4.01 cm is more accurate than 4.20 cm. Engineers check their tools against trusted standards so they can judge accuracy."
   ],
   [
    "significant figures",
    "Count from the first nonzero digit to the last digit that was really measured. In 0.0450 the zeros in front only place the decimal point, so 4, 5 and the final 0 count: 3 significant figures. That final 0 says the length was measured to the ten-thousandth."
   ]
  ]
 },
 {
  "title": "A sign change traps a root",
  "text": "If f is continuous, f(a) < 0 and f(b) > 0, the graph must cross zero between a and b. For f(x) = x² − 2: f(1) is negative and f(2) is positive, so √2 is trapped in [1, 2].",
  "steps": [
   "1² − 2 = −1 at x = 1: below the axis.",
   "2² − 2 = 2 at x = 2: above the axis.",
   "A continuous graph cannot jump the axis, so a root lies in [1, 2]."
  ],
  "terms": []
 },
 {
  "title": "Ride the tangent to the axis",
  "text": "Stand at x₀ on the curve, draw the tangent, and slide down it to zero. Setting f(x₀) + f′(x₀)(x − x₀) = 0 gives x₁ = x₀ − f(x₀)/f′(x₀). For x² − 2 from x₀ = 1:",
  "steps": [
   "At x₀ = 1: f = 1 − 2 = −1, and the slope is 2 × 1 = 2.",
   "x₁ = 1 − (−1) ÷ 2 = 1.5.",
   "At 1.5: f = 2.25 − 2 = 0.25 and the slope is 2 × 1.5 = 3, so x₂ = 1.5 − 0.25 ÷ 3 ≈ 1.4167.",
   "True √2 ≈ 1.4142: two steps, three correct digits."
  ],
  "terms": []
 },
 {
  "title": "Rewrite as x = g(x), then repeat",
  "text": "Write the equation as x = g(x), guess x₀, and feed each answer back in. If the values settle, they settle on a fixed point where x = g(x). For g(x) = 0.5x + 3 from x₀ = 2:",
  "steps": [
   "0.5 × 2 + 3 = 4, so x₁ = 4.",
   "0.5 × 4 + 3 = 5, so x₂ = 5.",
   "0.5 × 5 + 3 = 5.5, so x₃ = 5.5; then 5.75, 5.875, …",
   "Fixed point: x = 0.5x + 3 gives 0.5x = 3, so x = 6."
  ],
  "terms": []
 },
 {
  "title": "A line through two readings",
  "text": "Dr. Catalyst's sensor reads 112 Ω at 20 °C and 118 Ω at 30 °C. To estimate the reading at 24 °C, go 4/10 of the way from one reading to the other.",
  "steps": [
   "Fraction of the way: (24 − 20) ÷ (30 − 20) = 0.4.",
   "Reading: 112 + (118 − 112) × 0.4 = 112 + 2.4 = 114.4 Ω."
  ],
  "terms": []
 },
 {
  "title": "How big is the miss?",
  "text": "An interpolating polynomial hits its nodes, but between them it can miss. Through n + 1 nodes the miss is f(x) − p(x) = f⁽ⁿ⁺¹⁾(ξ)/(n + 1)! × (x − x₀)(x − x₁)…(x − xₙ) for some ξ in the interval. For a straight line between nodes h apart, the product is largest at the midpoint, (h/2)², so |error| ≤ h²/8 × max|f″|.",
  "steps": [
   "At the midpoint of a gap h wide, the two distances are h/2 each, so the product is h²/4; with the 1/2! in front that gives h²/8 × max|f″|.",
   "x² on [0, 2]: the chord gives 2 at x = 1 but the curve gives 1, a miss of 1. The bound: 2² ÷ 8 × 2 = 1, exactly the miss (f″ = 2).",
   "To guarantee an error of 0.01 when |f″| ≤ 2: h² ≤ 8 × 0.01 ÷ 2 = 0.04, so rows at most 0.2 apart."
  ],
  "terms": []
 },
 {
  "title": "Residuals measure the misses",
  "text": "A residual is actual minus predicted: y − ŷ. For the data (0, 3), (1, 3), (2, 5), (3, 9) and the line y = 2x + 2, fill the residuals. Least squares picks the line with the smallest sum of squared residuals (SSE).",
  "steps": [
   "x = 0: 3 − 2 = 1.",
   "x = 1: 3 − 4 = −1.",
   "x = 2: 5 − 6 = −1, and x = 3: 9 − 8 = 1.",
   "SSE = 1 + 1 + 1 + 1 = 4. The plain residuals add to 0, so only the squares can tell good lines from bad."
  ],
  "terms": []
 },
 {
  "title": "Straighten an exponential: fit ln y",
  "text": "A model y = a·eᵇˣ is not a line, but its log is: ln y = ln a + bx. Fit a straight line to the points (x, ln y), then b is the slope and a = e^intercept. Fitting ln y weighs every point by its relative miss, so it is close to, but not the same as, fitting y itself.",
  "steps": [
   "Readings 3, 6, 12, 24 at x = 0, 1, 2, 3: ln y = 1.099, 1.792, 2.485, 3.178.",
   "Each step adds 1.792 − 1.099 = 0.693 = ln 2, so the slope b = 0.693.",
   "The intercept is 1.099 = ln 3, so a = 3 and y = 3e^(0.693x) = 3 × 2ˣ."
  ],
  "terms": []
 },
 {
  "title": "Slopes from a table",
  "text": "With values of f(x) = x² at 2.9, 3 and 3.1 (h = 0.1), three slope estimates at x = 3 come from three pairs of points. The true f′(3) = 6.",
  "steps": [
   "Forward: (9.61 − 9) ÷ 0.1 = 6.1.",
   "Backward: (9 − 8.41) ÷ 0.1 = 5.9.",
   "Central: (9.61 − 8.41) ÷ 0.2 = 6, exact here."
  ],
  "terms": []
 },
 {
  "title": "Trapezoids under the curve",
  "text": "Join the table points with straight lines and add the trapezoid areas: T = h/2 × (f₀ + 2f₁ + … + 2fₙ₋₁ + fₙ). The ends count once, inside points twice. For f(x) = x² + 1 at x = 0, 1, 2 (values 1, 2, 5):",
  "steps": [
   "T = 1/2 × (1 + 2 × 2 + 5) = 5.",
   "Exact: 8/3 + 2 = 14/3 ≈ 4.67.",
   "The trapezoids are too high because the curve bends up under each straight top."
  ],
  "terms": []
 },
 {
  "title": "Eliminate below the pivot",
  "text": "Use row 1 to clear x from the rows below, then row 2 to clear y below it, until the matrix is a triangle. Then back-substitute from the bottom. Brick's truss: 2x + y + z = 5, 4x + 3y + 3z = 13, −2x + 2y + z = 3.",
  "steps": [
   "m = 4 ÷ 2 = 2: R2 − 2R1 gives [0, 1, 1 | 3].",
   "m = −2 ÷ 2 = −1: R3 + R1 gives [0, 3, 2 | 8].",
   "m = 3 ÷ 1 = 3: R3 − 3R2 gives [0, 0, −1 | −1].",
   "Back-substitute: z = 1, y = 3 − 1 = 2, x = (5 − 2 − 1) ÷ 2 = 1."
  ],
  "terms": []
 },
 {
  "title": "The Jacobian: every slope at once",
  "text": "For two equations f₁(x, y) = 0 and f₂(x, y) = 0, the Jacobian J holds every slope: row 1 is (∂f₁/∂x, ∂f₁/∂y), row 2 is (∂f₂/∂x, ∂f₂/∂y). Near a guess, F(x + Δx, y + Δy) ≈ F + J·Δ: the tangent-plane idea from vector calculus. Take f₁ = x² + y² − 5 and f₂ = x − y + 1 at the guess (1, 1).",
  "steps": [
   "∂f₁/∂x = 2x and ∂f₁/∂y = 2y, so row 1 at (1, 1) is (2 × 1, 2 × 1) = (2, 2).",
   "∂f₂/∂x = 1 and ∂f₂/∂y = −1: row 2 is (1, −1).",
   "F(1, 1) = (1 + 1 − 5, 1 − 1 + 1) = (−3, 1): neither equation holds yet."
  ],
  "terms": []
 },
 {
  "title": "Jacobi: each equation solves for its own unknown",
  "text": "Solve equation 1 for x and equation 2 for y, then sweep: every new value uses only the previous sweep. Brick's frame: 4x + y = 9, x + 5y = 7 (solution x = 2, y = 1).",
  "steps": [
   "x = (9 − y)/4 and y = (7 − x)/5.",
   "From (0, 0): x₁ = 9/4 = 2.25 and y₁ = 7/5 = 1.4.",
   "Next: x₂ = (9 − 1.4)/4 = 1.9 and y₂ = (7 − 2.25)/5 = 0.95.",
   "Then x₃ = (9 − 0.95)/4 = 2.0125 and y₃ = (7 − 1.9)/5 = 1.02."
  ],
  "terms": []
 },
 {
  "title": "Multiply, and the biggest mode wins",
  "text": "Write the start as x₀ = c₁v₁ + c₂v₂ in eigenvectors. Then Aᵏx₀ = c₁λ₁ᵏv₁ + c₂λ₂ᵏv₂, so the part with the biggest |λ| takes over. A = [[2, 1], [1, 2]] has λ₁ = 3 with v₁ = (1, 1) and λ₂ = 1 with v₂ = (1, −1). From x₀ = (1, 0):",
  "steps": [
   "A(1, 0) = (2 × 1 + 1 × 0, 1 × 1 + 2 × 0) = (2, 1).",
   "A(2, 1) = (2 × 2 + 1, 2 + 2 × 1) = (5, 4), then A(5, 4) = (14, 13).",
   "(1, 0) = ½(1, 1) + ½(1, −1), so A³(1, 0) = ½ × 27 × (1, 1) + ½ × 1 × (1, −1) = (14, 13): the λ₁ part grew 27 times, the λ₂ part not at all."
  ],
  "terms": []
 },
 {
  "title": "Three ways to take a step",
  "text": "For y′ = f(t, y) with step h, every method starts from the slope k₁ = f(t, y). Euler steps with k₁ alone. Heun averages k₁ with the slope at an Euler-predicted end. Classic RK4 samples four slopes: k₂ = f(t + h/2, y + (h/2)k₁), k₃ = f(t + h/2, y + (h/2)k₂), k₄ = f(t + h, y + h·k₃), then y₁ = y + (h/6)(k₁ + 2k₂ + 2k₃ + k₄). (Stopping at y₁ = y + h·k₂ is the midpoint method.) For y′ = y, y(0) = 1, h = 0.2, the true value is e^0.2 ≈ 1.2214.",
  "steps": [
   "Euler: 1 + 0.2 × 1 = 1.2.",
   "Heun: k₁ = 1, predictor 1.2, k₂ = 1.2, so y₁ = 1 + 0.1 × (1 + 1.2) = 1.22.",
   "RK4: k₁ = 1, k₂ = 1 + 0.1 × 1 = 1.1, k₃ = 1 + 0.1 × 1.1 = 1.11, k₄ = 1 + 0.2 × 1.11 = 1.222.",
   "RK4: y₁ = 1 + 0.2/6 × (1 + 2.2 + 2.22 + 1.222) = 1.2214, matching e^0.2 to 4 decimals."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases, thirty-one prompts across every chapter: errors and roots, fitting data, calculus by numbers, systems and motion, and transfer. One helper, 80% to pass. For every answer, ask what the error is and how it shrinks.",
  "steps": [],
  "terms": []
 }
]
