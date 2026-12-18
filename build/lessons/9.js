export default [
 {
  "title": "The unknown is a function",
  "text": "An algebra equation asks for a number. A differential equation asks for a whole function, described by how it changes. y′ = 0.5y says: wherever you are, the slope is half the height. y = e^(0.5t) obeys that rule everywhere.",
  "steps": [
   "At t = 2: y = e^(0.5 × 2) = e¹ ≈ 2.72 (height).",
   "Slope from the rule: 0.5 (rate) × y = 0.5 × 2.72 (height) ≈ 1.36 (slope).",
   "Differentiate: y′ = 0.5e^(0.5t), and at t = 2 that is also 0.5 × e¹ ≈ 1.36 (slope).",
   "That is the tangent drawn at t = 2: it rises about 1.36 per unit of t."
  ],
  "terms": []
 },
 {
  "title": "Dashes are slopes",
  "text": "At each point, draw a short dash with the slope the equation gives there. For dy/dx = y the dashes are flat on the x-axis and steepen as you go up. Every solution curve runs along the dashes.",
  "steps": [
   "dy/dx = y, so the dash at (x, y) has slope y.",
   "At (2, 1.5): slope 1.5, so 0.5 (step right) × 1.5 (slope) = 0.75 (rise).",
   "At (0, −1): slope −1, a dash tilting down.",
   "On the x-axis y = 0: every dash is flat."
  ],
  "terms": []
 },
 {
  "title": "Walk the tangent",
  "text": "Stand at a point, read the slope from the equation, walk along that tangent for a step h, and repeat. The orange path follows dy/dt = t − y from (0, 1) with h = 1.",
  "steps": [
   "At (0, 1): slope = 0 − 1 = −1.",
   "Step h = 1: y₁ = 1 (y now) + 1 (step size h) × (−1) = 0 (new y), so walk to (1, 0).",
   "At (1, 0): slope = 1 − 0 = 1, so y₂ = 0 (y now) + 1 (step size h) × 1 (slope) = 1 (new y).",
   "Repeat: (2, 1), (3, 2), (4, 3), the corners of the orange path."
  ],
  "terms": []
 },
 {
  "title": "Separate the variables",
  "text": "If dy/dx is (a function of x) × (a function of y), move every y to the dy side and every x to the dx side, then integrate each side on its own.",
  "steps": [
   "dy/dx = 2x·y: g(x) = 2x and h(y) = y.",
   "dy/y = 2x dx, so ln|y| = x² + C and y = Ae^(x²).",
   "Start y(0) = 3: A·e⁰ = A, so A = 3.",
   "Check: when x is 1, y = 3e ≈ 8.15 (height) and dy/dx = 2 × 1 × 8.15 ≈ 16.3 (slope) ✓"
  ],
  "terms": []
 },
 {
  "title": "Rate proportional to amount",
  "text": "dA/dt = kA: the more there is, the faster it changes. The solution is A = A₀e^(kt): growth when k > 0, decay when k < 0. Equal times multiply by equal factors.",
  "steps": [
   "A₀ = 50 g, k = 0.1 per hour.",
   "Rate now: dA/dt = 0.1 (rate per hour) × 50 (grams) = 5 (grams per hour).",
   "After 10 (hours): A = 50e^(0.1 × 10) = 50e ≈ 135.9 (grams).",
   "After 20 (hours): A = 50e^(0.1 × 20) = 50e² ≈ 369.5 (grams): another × e."
  ],
  "terms": []
 },
 {
  "title": "Standard form",
  "text": "Divide so y′ stands alone: y′ + p(t)·y = q(t). 2y′ + 6y = 4 becomes y′ + 3y = 2, so p = 3, not 6.",
  "steps": [
   "2y′ + 6y = 4: divide every term by 2.",
   "2y′ ÷ 2 = y′, 6y ÷ 2 = 3y, 4 ÷ 2 = 2.",
   "y′ + 3y = 2, so p = 3 and q = 2."
  ],
  "terms": []
 },
 {
  "title": "Growth with brakes",
  "text": "dP/dt = rP(1 − P/K). When P is small, (1 − P/K) ≈ 1 and growth looks exponential. As P nears K the bracket shrinks to 0 and growth stops.",
  "steps": [
   "Take r = 0.5, K = 1000.",
   "When P is 10: 0.5 × 10 × (1 − 10/1000) = 4.95 (growth rate), almost rP = 5.",
   "When P is 500: 0.5 × 500 × (1 − 0.5) = 125 (growth rate).",
   "When P is 990: 0.5 × 990 × (1 − 0.99) = 4.95 (growth rate): nearly stopped."
  ],
  "terms": []
 },
 {
  "title": "Freeze one variable",
  "text": "A function of x and y has a slope in each direction. ∂/∂x treats y as a fixed number and differentiates in x; ∂/∂y freezes x instead. This chapter writes M_y for ∂M/∂y and N_x for ∂N/∂x.",
  "steps": [
   "f = x²y + 3x: freeze y, so ∂f/∂x = 2xy + 3 (y rides along like a constant).",
   "Freeze x instead: ∂f/∂y = x², because 3x has no y and gives 0.",
   "At (1, 2): ∂f/∂x = 2 × 1 × 2 + 3 = 7 and ∂f/∂y = 1² = 1.",
   "M = 2xy + 3 gives M_y = 2x; N = x² + 4y gives N_x = 2x."
  ],
  "terms": []
 },
 {
  "title": "One point, one path",
  "text": "For y′ = f(t, y) with y(t₀) = y₀: if f and ∂f/∂y are continuous in a box around (t₀, y₀), exactly one solution passes through that point, at least for a while. So two solution curves can never cross or touch, which is why no solution crosses an equilibrium line.",
  "steps": [
   "y′ = y − t: f = y − t and ∂f/∂y = 1 are continuous everywhere, so every start has exactly one solution.",
   "Through (0, 1) it is y = t + 1: y′ = 1 and y − t = (t + 1) − t = 1 ✓",
   "Through (0, 2) it is y = t + 1 + eᵗ. At t = 0 that gives 0 + 1 + 1 = 2 ✓, and it stays above y = t + 1 forever.",
   "If two solutions met at a point, that point would have two futures, and the theorem rules that out."
  ],
  "terms": []
 },
 {
  "title": "Guess eʳᵗ",
  "text": "Try y = eʳᵗ: y′ = reʳᵗ and y″ = r²eʳᵗ. Every term shares eʳᵗ, which is never 0, so ay″ + by′ + cy = 0 becomes ar² + br + c = 0. Calculus becomes algebra. Because the law is linear, any C₁y₁ + C₂y₂ of two solutions is a solution too (superposition), and two starting values fix C₁ and C₂.",
  "steps": [
   "y″ − 3y′ + 2y = 0 becomes r² − 3r + 2 = 0, so (r − 1)(r − 2) = 0: r = 1 or r = 2.",
   "Check y = e²ᵗ at t = 0: y = 1, y′ = 2, y″ = 4, and 4 − 3 × 2 + 2 × 1 = 0 ✓",
   "Superposition: every C₁eᵗ + C₂e²ᵗ solves it. A nonlinear law loses this: y = −1/t solves y′ = y², but −2/t does not.",
   "Fit y(0) = 0 and y′(0) = 1: y′ = C₁eᵗ + 2C₂e²ᵗ, so at t = 0, C₁ + C₂ = 0 and C₁ + 2C₂ = 1.",
   "Subtract: C₂ = 1, so C₁ = −1 and y = e²ᵗ − eᵗ."
  ],
  "terms": []
 },
 {
  "title": "Mass, damper, spring",
  "text": "mx″ + cx′ + kx = 0. With no damper it oscillates at ω₀ = √(k/m). The characteristic equation is mr² + cr + k = 0, so everything hangs on c² − 4mk.",
  "steps": [
   "m = 1 kg, k = 4 N/m: ω₀ = √(4 (spring constant) ÷ 1 (mass in kg)) = 2 (natural frequency in rad/s).",
   "4mk = 4 × 1 (mass in kg) × 4 (spring constant) = 16, and 4² = 16, so c = 4 (critical damper).",
   "c = 1 (damper): c² = 1 < 16, so r = (−1 ± √(1 − 16))/2 ≈ −0.5 ± 1.94i: it rings."
  ],
  "terms": []
 },
 {
  "title": "Free plus forced",
  "text": "For ay″ + by′ + cy = g(t), the general solution is yₕ + yₚ: the unforced solution with its two constants, plus any one solution that produces g. Fit the starting values to the whole y, never to yₕ alone.",
  "steps": [
   "y″ + 3y′ + 2y = 4.",
   "yₕ: r² + 3r + 2 = 0 gives r = −1, −2, so yₕ = C₁e⁻ᵗ + C₂e⁻²ᵗ.",
   "yₚ: try y = A, so 0 + 0 + 2A = 4 and A = 2.",
   "y = C₁e⁻ᵗ + C₂e⁻²ᵗ + 2: the free part dies away, leaving 2.",
   "Fit the starts to the whole y = yₕ + yₚ. From rest, y(0) = 0 and y′(0) = 0: C₁ + C₂ + 2 = 0 and −C₁ − 2C₂ = 0.",
   "So C₁ = −2C₂, and −2C₂ + C₂ = −2 gives C₂ = 2 and C₁ = −4: y = −4e⁻ᵗ + 2e⁻²ᵗ + 2."
  ],
  "terms": []
 },
 {
  "title": "A true pair: the Wronskian",
  "text": "Two solutions y₁, y₂ of a second-order linear law form a fundamental set when their Wronskian W = y₁y₂′ − y₁′y₂ is not 0. Then every solution is C₁y₁ + C₂y₂, and any start can be matched: W(t₀) is the determinant of the 2 × 2 system for C₁ and C₂.",
  "steps": [
   "cos 3t and sin 3t: W = cos 3t · 3cos 3t − (−3sin 3t) · sin 3t = 3(cos² 3t + sin² 3t) = 3.",
   "The four numbers at 0 are 1, 0, 0 and 3: 1 × 3 − 0 × 0 = 3, not 0, so they are a true pair for y″ + 9y = 0.",
   "e²ᵗ and te²ᵗ: W = e²ᵗ(1 + 2t)e²ᵗ − 2e²ᵗ · te²ᵗ = e⁴ᵗ, never 0. That is why a repeated root needs teʳᵗ.",
   "eᵗ and 4eᵗ: W = eᵗ · 4eᵗ − eᵗ · 4eᵗ = 0. Not a pair: 4eᵗ is a multiple of eᵗ, and C₁eᵗ + C₂ · 4eᵗ cannot fit every start."
  ],
  "terms": []
 },
 {
  "title": "Guess a power series",
  "text": "Some laws have no formula answer, so build one: put y = a₀ + a₁x + a₂x² + … into the law and match the coefficient of each power of x. For y′ = y: y′ = a₁ + 2a₂x + 3a₃x² + …, so a₁ = a₀, 2a₂ = a₁, 3a₃ = a₂, and in general aₙ = a₀/n!.",
  "steps": [
   "1 × a₁ = a₀ (the x⁰ match), then 2a₂ = a₁ and 3a₃ = a₂.",
   "With a₀ = 1: a₁ = 1, a₂ = 1/2 and a₃ = 1/6. Check one: 3 × (1/6) = 1/2 = a₂.",
   "y = 1 + x + x²/2 + x³/6 + …: the Taylor series of eˣ.",
   "At x = 1 those four terms give 1 + 1 + 0.5 + 0.1667 ≈ 2.667, already close to e ≈ 2.718."
  ],
  "terms": []
 },
 {
  "title": "Two coupled rates",
  "text": "When two quantities feed each other, x′ = ax + by and y′ = cx + dy. As a matrix: x′ = Ax. A point in the plane is a state; its arrow is where it goes next.",
  "steps": [
   "x′ = −2x + y, y′ = x − 2y, so A = [[−2, 1], [1, −2]].",
   "At the state (1, 0): x′ = −2 × 1 + 0 = −2, y′ = 1 − 2 × 0 = 1.",
   "Its arrow is (−2, 1): x shrinks while y grows.",
   "At (1, 1): x′ = −2 + 1 = −1, y′ = 1 − 2 = −1: heading in toward the origin.",
   "A second-order law becomes a system too: for y″ + 3y′ + 2y = 0 set x₁ = y and x₂ = y′, so x₁′ = x₂ and x₂′ = y″ = −2x₁ − 3x₂.",
   "That is A = [[0, 1], [−2, −3]], with det 0 × (−3) − 1 × (−2) = 2 and trace −3: λ² + 3λ + 2 = 0 gives λ = −1, −2, the characteristic roots."
  ],
  "terms": []
 },
 {
  "title": "Where both rates stop",
  "text": "An equilibrium of x′ = f(x, y), y′ = g(x, y) is a point where f = 0 and g = 0 together. For competing species x′ = x(3 − x − 2y), y′ = y(2 − x − y), each rate is zero on its own lines: x = 0 or x + 2y = 3, and y = 0 or x + y = 2. The equilibria are where an x-line meets a y-line.",
  "steps": [
   "x = 0 and y = 0: the point (0, 0).",
   "y = 0 with x + 2y = 3 gives (3, 0); x = 0 with x + y = 2 gives (0, 2).",
   "x + 2y = 3 and x + y = 2: subtract to get y = 1, then x = 1: the point (1, 1).",
   "Check (1, 1): 1 × (3 − 1 − 2 × 1) = 0 and 1 × (2 − 1 − 1) = 0 ✓. Four equilibria, not just the origin."
  ],
  "terms": []
 },
 {
  "title": "An integral that eats derivatives",
  "text": "ℒ{f} = ∫₀^∞ e^(−st)f(t) dt turns a function of t into a function of s. For f = 1 at s = 1 it is the shaded area under e^(−t): exactly 1, and in general ℒ{1} = 1/s. Its superpower: ℒ{y′} = sY − y(0). Derivatives become multiplication. Apply the rule to y′ itself and ℒ{y″} = s²Y − s·y(0) − y′(0).",
  "steps": [
   "ℒ{1} = ∫₀^∞ e^(−st) dt = [−e^(−st)/s] from 0 to ∞ = 1/s.",
   "At s = 1 the area is 1/1 = 1; the part shaded up to t = 6 is 1 − e^(−6) ≈ 0.998.",
   "Rule check with y = e^(2t): Y = 1/(s − 2) and y(0) = 1.",
   "sY − y(0) = s/(s − 2) − 1 = 2/(s − 2), which is ℒ{2e^(2t)} = ℒ{y′} ✓",
   "ℒ{y″} = s·ℒ{y′} − y′(0) = s(sY − y(0)) − y′(0) = s²Y − s·y(0) − y′(0).",
   "y″ + 4y = 0 with y(0) = 1, y′(0) = 0: s²Y − s + 4Y = 0, so (s² + 4)Y = s and Y = s/(s² + 4), the cos 2t entry: y = cos 2t."
  ],
  "terms": []
 },
 {
  "title": "Switch on at t = c",
  "text": "The unit step u_c(t) is 0 before t = c and 1 after: a 5 V supply switched on at t = 2 s is 5u₂(t). Its transform is ℒ{u_c} = ∫ from c to ∞ of e^(−st) dt = e^(−cs)/s. Delaying a whole signal by c multiplies its transform by e^(−cs): ℒ{u_c(t)f(t − c)} = e^(−cs)F(s).",
  "steps": [
   "5 × u₂(3) = 5 × 1 = 5 V at t = 3, but 5 × u₂(1) = 5 × 0 = 0 at t = 1.",
   "ℒ{u₂(t)} = e^(−2s)/s: the step 1/s, delayed by 2.",
   "ℒ{u₂(t)(t − 2)} = e^(−2s) × 1/s² = e^(−2s)/s²: the ramp t, delayed by 2.",
   "Backwards: e^(−3s)/(s + 1) is e^(−3s) times ℒ{e^(−t)}, so it came from u₃(t)e^(−(t − 3)), not u₃(t)e^(−t)."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases, thirty prompts across every chapter: first-order laws, models, oscillators, systems and transforms. One helper, 80% to pass. Read each equation as a story about change before you pick a method.",
  "steps": [],
  "terms": []
 }
]
