export default [
 {
  "title": "Where is it heading?",
  "text": "You met limits at the Edge of the Map: where f(x) is heading as x closes in on a, not what happens at a. Now the algebra gets harder. f(x) = (x³ − 1)/(x − 1) has no value at 1, yet from both sides its values close in on 3.",
  "steps": [
   "At x = 1 the formula gives (1 − 1)/(1 − 1) = 0/0: no value at all.",
   "Just left: f(0.9) = (0.729 − 1)/(0.9 − 1) = 0.271/0.1 = 2.71",
   "Just right: f(1.1) = (1.331 − 1)/(1.1 − 1) = 0.331/0.1 = 3.31",
   "Closer still, f(1.01) = 3.0301. Both sides head for 3: the open dot at (1, 3) on the graph.",
   "Heading off to infinity works the same way: as x → ∞ only the leading terms count, so (3x² + 1)/(2x² − x) → 3/2. At x = 100 it is already 30001/19900 ≈ 1.508."
  ],
  "terms": []
 },
 {
  "title": "Limit laws",
  "text": "Limits pass through +, −, × and ÷ (as long as the bottom limit is not 0) and through constant multiples: find each limit, then combine. Polynomials, rational functions where the bottom is not 0, roots, sin, cos, eˣ and ln are continuous on their domains, so for them a limit is just substitution. tan x = sin x/cos x breaks only where cos x = 0, at x = π/2 + kπ.",
  "steps": [
   "As x → 2, lim f = 3 and lim g = −2.",
   "3 + (−2) = 1 is lim (f + g), and 3 × (−2) = −6 is lim f·g.",
   "2 × 3 − (−2) = 8 is where 2f − g heads; the bottom f·g heads to −6, not 0, so lim (2f − g)/(f·g) = 8/(−6) = −4/3.",
   "(4 + 1)/(2 + 3) = 5/5 = 1 is lim x→2 (x² + 1)/(x + 3): continuous, so substitute.",
   "Where a bottom is 0 the law gives nothing: (x + 1)/(x² − 4) is continuous everywhere except x = ±2."
  ],
  "terms": []
 },
 {
  "title": "Secants shrink to a tangent",
  "text": "A secant slope [f(a + h) − f(a)]/h is an average rate. Shrink h: the secants swing toward the tangent. Its slope is the derivative f′(a). With only data or a drawn tangent, estimate it.",
  "steps": [
   "On the model f(x) = x² and a = 1, so f(1) = 1.",
   "h is 1 (step size h): (f(2) − f(1)) ÷ 1 = (4 − 1) ÷ 1 = 3 (secant slope)",
   "h is 0.5 (step size h): (2.25 − 1) ÷ 0.5 = 2.5 (secant slope)",
   "h is 0.1 (step size h): (1.21 − 1) ÷ 0.1 = 2.1 (secant slope)",
   "The secant slopes 3, 2.5, 2.1 close in on 2 (slope of the tangent), so f′(1) = 2 at the point (1, 1).",
   "From data, use the readings on both sides of a: [f(a + h) − f(a − h)]/(2h). Readings s = 1, 7, 21 m at t = 0, 2, 4 s give s′(2) ≈ (21 − 1)/4 = 5 m/s.",
   "From a drawn tangent, read rise over run: through (2, 1) and (4, 5) its slope is (5 − 1)/(4 − 2) = 2."
  ],
  "terms": []
 },
 {
  "title": "Why the power rule works",
  "text": "Pascal's triangle expands (x + h)³ = x³ + 3x²h + 3xh² + h³. Subtract x³, divide by h: 3x² + 3xh + h², which heads to 3x² as h → 0. The same pattern gives d/dx xⁿ = n·xⁿ⁻¹ for any real n, so √x = x^½ has slope 1/(2√x). Sums split term by term: (3x⁴ − 5x)′ = 12x³ − 5.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Rates multiply",
  "text": "If gear A turns 3 times per turn of B, and B turns 2 times per turn of C, then A turns 6 times per turn of C. The chain rule is the same idea: d/dx f(g(x)) = f′(g(x))·g′(x).",
  "steps": [
   "Gears: 3 (A turns per B turn) × 2 (B turns per C turn) = 6 (A turns per C turn).",
   "y = (x² + 1)³ at x = 1: the inside is u = 1² + 1 = 2 (inside value).",
   "Outer rate dy/du = 3u² = 3 × 2² = 12 (outer rate); inner rate du/dx = 2x = 2 × 1 = 2 (inner rate).",
   "dy/dx = 12 × 2 = 24 (overall rate)",
   "From a table, for h = f(g(x)): g(1) = 3, g′(1) = 2 and f′(3) = −4 give h′(1) = f′(g(1)) × g′(1) = f′(3) × 2 = −4 × 2 = −8. Read f′ at g(1) = 3, not at 1."
  ],
  "terms": []
 },
 {
  "title": "Slopes of waves",
  "text": "With x in radians, the slope of sin x is cos x: steepest (1) at 0, flat at π/2, steepest downward (−1) at π. The slope of cos x is −sin x: cos x starts at its peak and falls. These slopes need radians; in degrees every slope picks up a factor π/180. tan x = sin x/cos x, so the quotient rule gives (tan x)′ = sec²x, and cot, sec and csc follow the same way.",
  "steps": [
   "Secant check at 0: (sin 0.01 − sin 0) ÷ 0.01 ≈ 0.99998, almost exactly cos 0 = 1.",
   "At π/2 ≈ 1.57 the slope of sin is cos(π/2) = 0: sin is flat at its peak, just where the dashed cos crosses the axis.",
   "At π ≈ 3.14 the slope of sin is cos π = −1: sin falls through the axis as steeply as it can.",
   "The slope of cos at π/2 is −sin(π/2) = −1 × 1 = −1: cos is falling fastest there.",
   "(tan x)′ = (cos x · cos x − sin x · (−sin x))/cos²x = (cos²x + sin²x)/cos²x = 1/cos²x = sec²x. At π/4: 1/(√2/2)² = 1/(1/2) = 2.",
   "Likewise (cot x)′ = −csc²x, (sec x)′ = sin x/cos²x = sec x tan x and (csc x)′ = −csc x cot x. In degrees, sin 1° − sin 0° ≈ 0.01745 per degree, which is π/180, not 1."
  ],
  "terms": []
 },
 {
  "title": "Mirror slopes",
  "text": "Mirroring a graph in y = x swaps rise and run, so slopes become their reciprocals: if f(a) = b, then (f⁻¹)′(b) = 1/f′(a). The slope of the inverse at b uses f′ at a, the input that f sends to b.",
  "steps": [
   "f(x) = x² for x ≥ 0 has inverse √x. 2² = 4, so (2, 4) is on f and (4, 2) is on √x.",
   "2 × 2 = 4 = f′(2), so the mirrored tangent at (4, 2) has slope 1/f′(2) = 1/4.",
   "Check: (√x)′ = 1/(2√x), and 1/(2 × 2) = 1/4 at x = 4.",
   "No formula for f⁻¹ needed: f(x) = x³ + x has f(1) = 2 and 3 × 1² + 1 = 4 = f′(1), so (f⁻¹)′(2) = 1/4. Using f′(2) = 13 is the wrong point.",
   "This is why (ln x)′ = 1/x: eˣ has slope eᵃ at a, so its inverse ln has slope 1/eᵃ = 1/x at x = eᵃ."
  ],
  "terms": []
 },
 {
  "title": "Tangent line",
  "text": "At x = a the tangent passes through (a, f(a)) with slope f′(a): y = f(a) + f′(a)(x − a). Near a it is an excellent stand-in for the curve.",
  "steps": [
   "On the graph f(x) = x² and a = 1: f(1) = 1² = 1 (height) and f′(1) = 2 × 1 = 2 (slope of the tangent).",
   "y = 1 + 2(x − 1), which tidies to y = 2x − 1.",
   "Stand-in test at 1.1 (x-value): the line gives 2 × 1.1 − 1 = 1.2 (line height), the curve gives 1.1² = 1.21 (curve height)."
  ],
  "terms": []
 },
 {
  "title": "Linearise, then judge",
  "text": "Near x = a a curve is almost its tangent line: L(x) = f(a) + f′(a)(x − a). Concavity says which way the estimate errs. Where f″ > 0 the curve is concave up, bending like a cup, and the tangent runs below it (an underestimate); where f″ < 0 it is concave down, like a cap, and the tangent runs above it (an overestimate).",
  "steps": [
   "f(x) = √x at a = 4: f(4) = 2, and f′(x) = 1/(2√x) gives f′(4) = 1/4.",
   "2 + 0.4 × 1/4 = 2.1, so L(4.4) = 2.1 estimates √4.4.",
   "√x is concave down (f″ < 0), so the tangent sits above the curve: 2.1 is a little high, since √4.4 ≈ 2.0976.",
   "3² + 6 × 0.1 = 9.6 estimates 3.1² from the tangent at 3. x² is concave up, so it is a little low: 3.1² = 9.61."
  ],
  "terms": []
 },
 {
  "title": "Differentiate, then substitute",
  "text": "Related rates: quantities that change together are tied by one equation, so their rates are tied too. Rule: write the equation, differentiate both sides with respect to time, and only then put in the values at the instant.",
  "steps": [
   "1. A ripple: A = πr²",
   "2. d/dt both sides: dA/dt = 2πr·dr/dt",
   "3. Now r = 5 (cm) and dr/dt = 2 (cm/s): dA/dt = 2π × 5 × 2 = 20π ≈ 62.8 (cm² per second)",
   "Wrong order: π × 5² = 25π is just a constant area, so its rate comes out 0."
  ],
  "terms": [
   [
    "optimize",
    "To optimize, decide what \"best\" means, list the limits, then compare the options that fit. With 20 m of fence, a 5 m × 5 m pen holds 25 m², more than 6 m × 4 m (24 m²) or 9 m × 1 m (9 m²)."
   ]
  ]
 },
 {
  "title": "Where slopes break",
  "text": "f′(a) exists only when the slopes from the left and from the right agree. A corner (|x| at 0), a cusp (x^(2/3) at 0), a vertical tangent (x^(1/3) at 0) and a jump all break the derivative. Differentiable at a forces continuous at a, but not the other way round: |x| is continuous at 0 with no slope there.",
  "steps": [
   "|x| at 0, from the right: (|0.1| − 0)/0.1 = 0.1/0.1 = 1.",
   "From the left: (|−0.1| − 0)/(−0.1) = 0.1/(−0.1) = −1. The sides disagree: a corner, so f′(0) does not exist.",
   "Joining x² (x ≤ 1) to 2x − 1 (x > 1): heights 1² = 1 and 2 × 1 − 1 = 1 meet, and slopes 2 × 1 = 2 and 2 match, so the join is smooth and f′(1) = 2.",
   "Joining x² to 3x − 2 instead: the heights 1 and 3 − 2 = 1 meet, but the slopes 2 and 3 do not: a corner at x = 1."
  ],
  "terms": []
 },
 {
  "title": "First derivative test",
  "text": "f′ > 0: f rises. f′ < 0: f falls. A local max is where f′ goes + to −, a local min where it goes − to +. f′ = 0 with no sign change (x³ at 0) is neither.",
  "steps": [
   "For f(x) = x³ − 3x, f′(x) = 3x² − 3, which is 0 at x = −1 and x = 1.",
   "f′(−2) = 3 × 4 − 3 = 9 > 0: rising.",
   "f′(0) = 0 − 3 = −3 < 0: falling. f′(2) = 12 − 3 = 9 > 0: rising.",
   "So f′ goes + to − at −1 (the max on the line) and − to + at 1 (the min)."
  ],
  "terms": []
 },
 {
  "title": "Undo the derivative",
  "text": "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C. Check by differentiating: you must get the integrand back. ∫ 6x² dx = 2x³ + C.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Midpoints and trapezoids",
  "text": "Two better estimates than left or right sums. Midpoint: each strip is as tall as f at its middle. Trapezoid: a straight top joins the two end heights, so each strip adds width × (left + right)/2; with equal strips T = (L + R)/2, and uneven strips each use their own width. On a curve that bends up, trapezoids run high and midpoints run low; bending down, the reverse.",
  "steps": [
   "On the graph f(x) = 1 + x² on [0, 2], with 2 strips, so Δx = (2 − 0)/2 = 1 (strip width).",
   "Midpoints 0.5 and 1.5: heights 1.25 and 3.25, so M = (1.25 + 3.25) × 1 = 4.5 (midpoint estimate)",
   "Ends f(0) = 1, f(1) = 2, f(2) = 5: T = 1 × (1 + 2)/2 + 1 × (2 + 5)/2 = 1.5 + 3.5 = 5 (trapezoid estimate)",
   "Check: L = (1 + 2) × 1 = 3 and R = (2 + 5) × 1 = 7, and (3 + 7)/2 = 5. The true area is 14/3 ≈ 4.67: the curve bends up, so T is high and M is low."
  ],
  "terms": []
 },
 {
  "title": "Accumulation",
  "text": "G(x) = ∫ₐˣ g(t) dt is the shaded area from a up to a moving edge x. Push the edge a tiny step h: the area grows by a strip about g(x) tall and h wide, so G′(x) = g(x). G is an antiderivative of g, so ∫ₐᵇ g = G(b) − G(a) = F(b) − F(a) for any antiderivative F. Area below the axis counts negative: ∫₀² (x − 1) dx = −1/2 + 1/2 = 0, the net area, even though the total shaded area is 1/2 + 1/2 = 1. And integrating a rate gives the total change: a speed v(t) ≥ 0 gives the distance travelled, ∫ v dt.",
  "steps": [
   "In the picture g(t) = 1 + 0.25t + 0.2t², a = 0.5 and the edge is at x = 2.5.",
   "Edge height: g(2.5) = 1 + 0.625 + 1.25 = 2.875 (edge height), so G′(2.5) = 2.875.",
   "Push the edge by h = 0.1 (step size h): new strip ≈ g(2.5) × h = 2.875 × 0.1 = 0.2875 (strip area).",
   "Total: with F(t) = t + 0.125t² + t³/15, F(2.5) − F(0.5) ≈ 4.323 − 0.540 ≈ 3.783 (shaded area)."
  ],
  "terms": []
 },
 {
  "title": "Read the table backwards",
  "text": "Every derivative you know, read backwards, is an antiderivative: ∫ cos x dx = sin x + C, ∫ sin x dx = −cos x + C, ∫ sec²x dx = tan x + C, ∫ eˣ dx = eˣ + C and ∫ aˣ dx = aˣ/ln a + C. The power rule fails only for x⁻¹ (it would divide by 0): ∫ dx/x = ln|x| + C, and the |x| covers x < 0 too. Two more come from inverse trig: ∫ dx/(1 + x²) = tan⁻¹x + C and ∫ dx/√(1 − x²) = sin⁻¹x + C.",
  "steps": [
   "Why sec²: tan x = sin x/cos x, and the quotient rule gives (cos²x + sin²x)/cos²x = 1/cos²x = sec²x.",
   "Why tan⁻¹: y = tan⁻¹x means tan y = x. Differentiate: sec²y·y′ = 1, so y′ = 1/(1 + tan²y) = 1/(1 + x²). Likewise sin y = x gives y′ = 1/cos y = 1/√(1 − x²).",
   "Evaluate: ∫ from 0 to π of sin x dx = (−cos π) − (−cos 0) = 1 + 1 = 2.",
   "And ∫ from 1 to e of dx/x = ln e − ln 1 = 1 − 0 = 1."
  ],
  "terms": []
 },
 {
  "title": "Average value",
  "text": "The average value of f on [a, b] is f_avg = (1/(b − a))·∫ₐᵇ f(x) dx: the height of the rectangle on [a, b] with the same area as the region under f. It is not the average of the end values, (f(a) + f(b))/2, unless f is a straight line.",
  "steps": [
   "f(x) = x² on [0, 3]: the area is ∫₀³ x² dx = 3³/3 = 9 (area under the curve).",
   "The width is 3 − 0 = 3, so f_avg = 9 ÷ 3 = 3 (average height).",
   "A 3-wide, 3-tall rectangle has the same area: 3 × 3 = 9. The end values average (0 + 9)/2 = 4.5, too high: x² spends most of the interval low.",
   "f really does hit its average: x² = 3 at x = √3 ≈ 1.73."
  ],
  "terms": []
 },
 {
  "title": "Top minus bottom",
  "text": "The area between two curves is the region trapped between them. Rule: area = ∫ (top − bottom) dx, from one crossing point to the next. Example: y = 2x and y = x².",
  "steps": [
   "Crossings: 2x = x² gives x(2 − x) = 0, so x = 0 and x = 2.",
   "Top is 2x: at x = 1, 2 × 1 = 2 is above 1² = 1.",
   "An antiderivative of 2x − x² is x² − x³/3.",
   "∫₀² (2x − x²) dx = (2² − 2³/3) − 0 = 4 − 8/3 = 4/3 (area between the curves)",
   "Between two velocity curves the area is a distance, because each runner covers ∫ v dt: with speeds 2t and t², ∫₀² (2t − t²) dt = 4/3 m is how far the faster one pulls ahead."
  ],
  "terms": []
 },
 {
  "title": "Washers",
  "text": "If the region does not touch the axis, each slice is a washer: a disc of outer radius R with a hole of radius r. Its area is π(R² − r²), not π(R − r)². Add up the washers: V = π∫ₐᵇ (R² − r²) dx, with R the curve farther from the axis.",
  "steps": [
   "Spin the region between y = x and y = x² (they meet at x = 0 and x = 1) about the x-axis: R = x and r = x².",
   "Washer at 0.5 (x-value): R = 0.5 and r = 0.25, so its area is π(0.25 − 0.0625) = 0.1875π.",
   "V = π∫₀¹ (x² − x⁴) dx = π(1/3 − 1/5) = 2π/15 ≈ 0.42.",
   "The trap π∫₀¹ (x − x²)² dx = π/30 squares the gap instead: at x = 0.5 that slice would be 0.25² = 0.0625, a third of the true 0.1875."
  ],
  "terms": []
 },
 {
  "title": "A rule for the slope",
  "text": "A differential equation gives the slope of an unknown function at every point: dy/dx = 2y says the slope is twice the height. Its solution is a function, not a number. Check a candidate by substituting it: both sides must agree for every x. Words become equations too: \"grows at a rate proportional to its size\" is dP/dt = kP, and \"a rumour spreads at a rate proportional to the N − y people who have not heard it\" is dy/dt = k(N − y).",
  "steps": [
   "Check y = 3e²ˣ in dy/dx = 2y: dy/dx = 6e²ˣ, and 2y = 6e²ˣ too, so it is a solution.",
   "At height 3 the rule asks for slope 2 × 3 = 6, and 3e²ˣ has slope 6e⁰ = 6 at x = 0.",
   "Adding a constant breaks it: y = 3e²ˣ + 1 still has dy/dx = 6e²ˣ, but 2y = 6e²ˣ + 2."
  ],
  "terms": []
 },
 {
  "title": "Separate, integrate, fix C",
  "text": "When dy/dx = g(x)·h(y), separate: every y with dy, every x with dx. Integrate both sides and write one + C straight away; then use the starting value to find C and solve for y. Forgetting C, or adding it only at the end, loses the starting value.",
  "steps": [
   "dy/dx = x/y with y(0) = 3. Separate: y dy = x dx.",
   "Integrate: y²/2 = x²/2 + C. The start gives 3²/2 = 0 + C, so C = 9/2 = 4.5.",
   "So y² = x² + 9 and y = √(x² + 9), positive like y(0) = 3. At x = 4: √(4² + 9) = √25 = 5.",
   "dy/dx = 2xy separates to dy/y = 2x dx, so ln|y| = x² + C and y = Ae^(x²), with A = e^C."
  ],
  "terms": []
 },
 {
  "title": "Parts: the product rule backwards",
  "text": "The product rule (uv)′ = u′v + uv′, integrated and rearranged, gives ∫ u dv = uv − ∫ v du. Pick u to be the factor that gets simpler when you differentiate it (ln x first, then a power of x) and dv a factor you can integrate. You will need ∫ eˣ dx = eˣ, ∫ e^(kx) dx = e^(kx)/k, ∫ cos x dx = sin x and ∫ sin x dx = −cos x.",
  "steps": [
   "∫ x eˣ dx: u = x and dv = eˣ dx, so du = dx and v = eˣ.",
   "uv − ∫ v du = xeˣ − ∫ eˣ dx = xeˣ − eˣ + C. Check: (xeˣ − eˣ)′ = eˣ + xeˣ − eˣ = xeˣ ✓",
   "1·e − e = 0 at the top and 0 − e⁰ = −1 at the bottom, so ∫₀¹ x eˣ dx = 0 − (−1) = 1.",
   "For ∫ ln x dx take u = ln x and dv = dx: x ln x − ∫ x·(1/x) dx = x ln x − x + C."
  ],
  "terms": []
 },
 {
  "title": "Slopes on a parametric path",
  "text": "When x and y both run on a clock t, the slope is a ratio of rates: dy/dx = (dy/dt) ÷ (dx/dt). The tangent is horizontal where dy/dt = 0 and vertical where dx/dt = 0 (as long as the other rate is not 0).",
  "steps": [
   "x = t², y = t³: dx/dt = 2t and dy/dt = 3t², so dy/dx = 3t²/(2t) = 3t/2.",
   "3 × 2 ÷ 2 = 3 is the slope at t = 2, the point (4, 8).",
   "Upside down, (dx/dt) ÷ (dy/dt), gives 4 ÷ 12 = 1/3 there: the classic slip.",
   "x = t², y = t³ − 3t: dy/dt = 3t² − 3 = 0 at t = 1 while dx/dt = 2, so the tangent is horizontal at t = 1."
  ],
  "terms": []
 },
 {
  "title": "Polar slopes",
  "text": "A polar curve r = f(θ) is a path with θ as the clock: x = r cos θ and y = r sin θ. The product rule gives dy/dθ = r′ sin θ + r cos θ and dx/dθ = r′ cos θ − r sin θ (r′ = dr/dθ), and dy/dx = (dy/dθ) ÷ (dx/dθ). The slope is not dr/dθ.",
  "steps": [
   "r = 1 + cos θ at θ = π/2: r = 1 and r′ = −sin(π/2) = −1.",
   "dy/dθ = (−1)(1) + (1)(0) = −1 and dx/dθ = (−1)(0) − (1)(1) = −1.",
   "(−1) ÷ (−1) = 1: the slope at the point (0, 1), while dr/dθ there is −1."
  ],
  "terms": []
 },
 {
  "title": "Partial sums",
  "text": "8 + 4 + 2 + 1 + …: the partial sums 8, 12, 14, 15, … creep toward 16. A geometric series with |r| < 1 sums to a/(1 − r) = 8/(1 − 1/2) = 16.",
  "steps": [],
  "terms": []
 },
 {
  "title": "The integral test",
  "text": "If f is positive and decreasing with f(n) = aₙ, then Σ aₙ and ∫₁^∞ f(x) dx converge together or diverge together: the boxes of height aₙ sit just above the curve. It proves the p-series rule: Σ 1/nᵖ converges exactly when p > 1. And first of all, the nth-term test: if aₙ does not go to 0, Σ aₙ diverges.",
  "steps": [
   "Σ 1/(n² + 1): ∫₁^∞ dx/(1 + x²) = lim [tan⁻¹ x] from 1 to b = π/2 − π/4 = π/4, finite, so the series converges.",
   "The sum is not π/4: the test only says whether the sum is finite.",
   "Σ 1/(n ln n), n ≥ 2: with u = ln x, ∫₂ᵇ dx/(x ln x) = ln(ln b) − ln(ln 2), which grows without bound, so the series diverges."
  ],
  "terms": []
 },
 {
  "title": "The alternating series test",
  "text": "Σ (−1)ⁿ⁺¹bₙ with bₙ > 0 converges when the sizes bₙ shrink steadily to 0 (each no bigger than the last, with limit 0). Its partial sums zigzag: each term overshoots, the next pulls back, by less every time. If bₙ does not go to 0, the series diverges (nth-term test).",
  "steps": [
   "1 − 1/2 + 1/3 − 1/4 + …: bₙ = 1/n shrinks steadily to 0, so it converges (to ln 2 ≈ 0.693).",
   "1 − 1/2 = 1/2 is S₂, then 1/2 + 1/3 = 5/6 is S₃, then 5/6 − 1/4 = 7/12 is S₄: up, down, up, down.",
   "Σ (−1)ⁿ n/(n + 1) diverges: its sizes head to 1, not 0."
  ],
  "terms": []
 },
 {
  "title": "Taylor polynomials about a",
  "text": "Near x = a, match f and its derivatives at a: Pₙ(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + … + f⁽ⁿ⁾(a)(x − a)ⁿ/n!. Use the derivatives at a, not at 0, and powers of (x − a).",
  "steps": [
   "√x about 4: f(4) = 2; f′(x) = 1/(2√x) gives f′(4) = 1/4; f″(x) = −1/(4x^(3/2)) gives f″(4) = −1/32.",
   "P₂(x) = 2 + (x − 4)/4 − (x − 4)²/64, because −1/32 ÷ 2! = −1/64.",
   "2 + 0.2/4 − 0.04/64 = 2.049375 ≈ √4.2, which is 2.04939 to 5 decimal places."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Four phases across the whole academy, one helper you may use once. Pass at 80% or better. Every chapter must already be mastered.",
  "steps": [],
  "terms": []
 }
]
