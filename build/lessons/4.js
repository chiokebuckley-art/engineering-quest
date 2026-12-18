export default [
 {
  "title": "Parent functions",
  "text": "Every family has a parent: y = x², y = |x|, y = √x and y = ∛x. Learn its shape and its key point (the vertex of x² and |x|, the start of √x, the centre of ∛x), and every relative is that shape moved or stretched.",
  "steps": [
   "Put x = 4 into each parent.",
   "4² = 4 × 4 = 16, so y = x² is already off the top of the grid.",
   "|−4| = |4| = 4: |x| has the same height on both sides.",
   "√4 = 2 because 2 × 2 = 4, and √x starts at x = 0: no negative inputs.",
   "∛8 = 2 because 2 × 2 × 2 = 8, and ∛(−8) = −2 because (−2)³ = −8: ∛x takes negative inputs too, through (−8, −2), (−1, −1), (0, 0), (1, 1) and (8, 2).",
   "All four pass through (0, 0) and (1, 1): 1² = |1| = √1 = ∛1 = 1."
  ],
  "terms": [
   [
    "nonlinear function",
    "In a nonlinear function the rate of change is not constant, so the graph curves. For y = x² the outputs 0, 1, 4, 9, 16 go up by 1, 3, 5, 7. Curves like this model the area of a square, a falling stone and savings that grow faster each year."
   ]
  ]
 },
 {
  "title": "Combine and chain",
  "text": "Add, subtract or multiply two functions by working out both outputs, then combining them: (f + g)(x) = f(x) + g(x) and (fg)(x) = f(x)·g(x). (f/g)(x) = f(x) ÷ g(x) has no value wherever g(x) = 0. A chain f(g(x)) is different: x goes into g first, and g’s output goes into f.",
  "steps": [
   "Take f(x) = x + 3 and g(x) = 2x. At x = 2: f(2) = 2 + 3 = 5 and g(2) = 2 × 2 = 4.",
   "Combine the outputs: (f + g)(2) is 5 + 4 = 9, and (fg)(2) is 5 × 4 = 20.",
   "Chain: f(g(2)) = f(4) = 4 + 3 = 7, but g(f(2)) = g(5) = 2 × 5 = 10. Order matters.",
   "Divide: (f/g)(x) = (x + 3)/(2x) has no value at x = 0, because 2 × 0 = 0 on the bottom."
  ],
  "terms": []
 },
 {
  "title": "Vertex form",
  "text": "y = a(x − h)² + k is x² slid to the vertex (h, k). The square is never negative, so with a > 0 the lowest y is k, reached at x = h. A negative a flips it into an arch.",
  "steps": [
   "y = (x − 2)² − 3 has h = 2 and k = −3.",
   "(2 − 2)² − 3 = 0 − 3 = −3: the lowest point, the dot (2, −3).",
   "(4 − 2)² − 3 = 4 − 3 = 1 and (0 − 2)² − 3 = 4 − 3 = 1: equal heights 2 either side.",
   "So the solid curve is the dashed x² moved right 2 and down 3."
  ],
  "terms": []
 },
 {
  "title": "Zero product",
  "text": "If A·B = 0 then A = 0 or B = 0. x² − x − 6 = (x − 3)(x + 2), so x = 3 or x = −2: the values that make each bracket zero. They are where the parabola crosses the x-axis.",
  "steps": [
   "x² − x − 6: (−3) × 2 = −6 and −3 + 2 = −1, so it is (x − 3)(x + 2).",
   "When a ≠ 1, as in 3x² + 13x + 4, find a × c first: 3 × 4 = 12, then a pair with product 12 and sum 13: 1 × 12 = 12 and 1 + 12 = 13.",
   "Split the middle term with that pair: 3x² + x + 12x + 4 = x(3x + 1) + 4(3x + 1) = (3x + 1)(x + 4).",
   "So 3x + 1 = 0 or x + 4 = 0: x = −1/3 or x = −4."
  ],
  "terms": []
 },
 {
  "title": "Knock out one letter",
  "text": "Three unknowns need three equations. Choose ONE letter and remove it from two different pairs of equations. That leaves two equations in two letters, which you already know how to solve.",
  "steps": [
   "(1) x + y + z = 6, (2) 2x − y + z = 3, (3) x + 2y − z = 2.",
   "Add (1) and (3): +z and −z cancel, leaving 2x + 3y = 8.",
   "Add (2) and (3): z cancels again, leaving 3x + y = 5.",
   "Solve the pair: y = 5 − 3x, so 2x + 3(5 − 3x) = 8, which gives x = 1 and then y = 5 − 3 = 2.",
   "Back in (1): 1 + 2 + z = 6, so z = 3. Check (2): 2 × 1 − 2 + 3 = 3 ✓."
  ],
  "terms": []
 },
 {
  "title": "Meet i",
  "text": "No real number squares to −1, so we name one: i, with i² = −1. Then √−9 = 3i. The powers of i cycle every four: i, −1, −i, 1, i, …",
  "steps": [
   "(3i)² = 9 × i² = 9 × (−1) = −9, so √−9 = 3i.",
   "A quadratic with D < 0 still has two roots: x² − 2x + 5 = 0 has D = (−2)² − 4 × 1 × 5 = 4 − 20 = −16.",
   "√−16 = 4i, so x = (2 ± 4i) ÷ 2 = 1 ± 2i: two complex roots, a conjugate pair."
  ],
  "terms": []
 },
 {
  "title": "End behaviour",
  "text": "For huge |x| the highest power wins. Even degree: both ends go the same way. Odd degree: opposite ways. A negative leading coefficient flips both. Find that term even when it is written last.",
  "steps": [
   "10³ − 2 × 10 = 1000 − 20 = 980 and (−10)³ − 2 × (−10) = −1000 + 20 = −980: the x³ term wins.",
   "Odd degree, positive lead: down on the left, up on the right, like the x³ − 2x curve.",
   "−10⁴ ÷ 4 − 10² + 2 = −2500 − 100 + 2 = −2598, and x = −10 gives the same.",
   "Even degree, negative lead: both ends fall, like the −x⁴/4 … curve."
  ],
  "terms": []
 },
 {
  "title": "Long division",
  "text": "Polynomial long division works like long division of numbers: divide the leading terms, multiply back, subtract, and repeat. Stop when what is left has a lower degree than the divisor: that is the remainder. Synthetic division is the shortcut that only works for divisors x − r.",
  "steps": [
   "2x³ ÷ x² = 2x. Multiply back: 2x(x² + 1) = 2x³ + 2x.",
   "Subtract that from 2x³ + 3x² − x + 5, leaving 3x² − 3x + 5.",
   "3x² ÷ x² = 3. Multiply back: 3(x² + 1) = 3x² + 3. Subtract, leaving −3x + 2.",
   "Degree 1 is below degree 2, so stop: quotient 2x + 3, remainder −3x + 2.",
   "Check at x = 1: 2 + 3 − 1 + 5 = 9 and (1 + 1) × (2 + 3) + (−3 + 2) = 10 − 1 = 9 ✓."
  ],
  "terms": []
 },
 {
  "title": "Multiply and divide by factors",
  "text": "Factor every top and bottom first. To multiply, multiply the tops and the bottoms, then cancel whole factors. To divide, multiply by the flipped second fraction. Any x that makes an original bottom zero stays excluded.",
  "steps": [
   "(x² − 4)/(x + 3) · (x + 3)/(x − 2) = (x − 2)(x + 2)(x + 3) / ((x + 3)(x − 2)).",
   "Cancel (x + 3) and (x − 2): the product is x + 2, for x ≠ −3 and x ≠ 2.",
   "Check at x = 1: (−3/4) × (4/−1) = 3, and 1 + 2 = 3 ✓.",
   "Divide: (x + 1)/(x − 5) ÷ (x + 1)/(x + 2) = (x + 1)/(x − 5) · (x + 2)/(x + 1) = (x + 2)/(x − 5)."
  ],
  "terms": []
 },
 {
  "title": "Factor, then cancel",
  "text": "(x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3, for x ≠ 3. Cancel whole factors, never terms: (x + 6)/(x + 2) is NOT 3 (try x = 1: 7/3).",
  "steps": [],
  "terms": []
 },
 {
  "title": "Roots are fractional powers",
  "text": "(8^(1/3))³ = 8¹, so 8^(1/3) must be ∛8 = 2. So a^(1/n) = ⁿ√a and a^(m/n) = (ⁿ√a)^m: the bottom is the root, the top is the power. Root first keeps numbers small.",
  "steps": [],
  "terms": []
 },
 {
  "title": "Multiply, do not add",
  "text": "Linear change adds the same amount each step: 3, 5, 7, 9. Exponential change multiplies by the same factor: 3, 6, 12, 24. In y = a·bˣ, a is the start and b the factor; b > 1 grows, 0 < b < 1 decays.",
  "steps": [
   "Line: 3 (start) + 2 (added each step) × 0 (steps) = 3. Curve: 3 (start) × 2⁰ = 3. Both start at 3.",
   "3 (start) + 2 (added each step) × 3 (steps) = 9: the line adds 2 three times.",
   "3 (start) × 2³ = 3 × 8 (three doublings) = 24: the curve doubles three times, near the top of the grid.",
   "3 (start) + 2 (added each step) × 4 (steps) = 11 but 3 (start) × 2⁴ = 48: the curve has left the picture."
  ],
  "terms": []
 },
 {
  "title": "A log is an exponent",
  "text": "log₂ 32 asks: 2 to what power gives 32? 2⁵ = 32, so log₂ 32 = 5. Logs and exponentials undo each other.",
  "steps": [
   "2⁵ = 2 × 2 × 2 × 2 × 2 = 32, so log₂ 32 = 5 (exponent).",
   "10³ = 10 × 10 × 10 = 1000, so log₁₀ 1000 = 3 (exponent).",
   "3 × 3 × 3 × 3 = 81, four 3s, so log₃ 81 = 4 (exponent).",
   "On the tower: pick base 2, then try exponents until the readout shows 32. That exponent is the log."
  ],
  "terms": []
 },
 {
  "title": "Add or multiply",
  "text": "Arithmetic: add the same d each step (3, 7, 11, 15; d = 4). Geometric: multiply by the same r (3, 6, 12, 24; r = 2). aₙ = a₁ + (n − 1)d, because the first term has had no steps yet.",
  "steps": [
   "Each step right in the table adds d = 4: 3 (first term) + 4 (common difference) = 7 (second term).",
   "Term 10 directly: 10 − 1 = 9 (steps from the first term), so 3 (first term) + 9 (steps) × 4 (common difference) = 3 + 36 = 39.",
   "Geometric 3, 6, 12, 24 uses aₙ = a₁·rⁿ⁻¹: term 4 is 3 (first term) × 2³ = 3 × 8 = 24 (fourth term)."
  ],
  "terms": [
   [
    "term",
    "Each term has a place, 1st, 2nd, 3rd and so on, and a value. In 4, 8, 12, 16 the 3rd term is 12. This \"term\" is an item in a list; a term in algebra, like 3x or −5 in 3x − 5, is a part of a sum."
   ],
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
  "title": "Centre and spread",
  "text": "The mean is the balance point: add the values and divide by how many there are. The standard deviation (SD) measures spread, the size of a typical distance from the mean: square each deviation, average the squares (divide by n, the number of values), then take the square root. Dividing by n gives the population SD, σ, which this chapter uses throughout.",
  "steps": [
   "Readings 45, 51, 51, 53 mV: mean = (45 + 51 + 51 + 53) ÷ 4 = 200 ÷ 4 = 50.",
   "Deviations from 50: −5, 1, 1 and 3. They add to −5 + 1 + 1 + 3 = 0, as deviations always do.",
   "Squares: 25 + 1 + 1 + 9 = 36, and 36 ÷ 4 = 9.",
   "SD = √9 = 3 mV: a typical reading sits about 3 mV from the mean.",
   "The range, 53 − 45 = 8, is not the SD.",
   "A calculator's sample SD (s) divides by n − 1 = 3 instead: √(36 ÷ 3) = √12 ≈ 3.46 mV, a little bigger. Here the SD always divides by n."
  ],
  "terms": []
 },
 {
  "title": "How was the data gathered?",
  "text": "A survey asks a sample questions. An observational study watches and records without changing anything. An experiment randomly assigns treatments, so it is the only design that can show cause and effect. A random sample from the whole group avoids bias; volunteers, or \"the first 50 through the gate\", do not, and a bigger biased sample is still biased.",
  "steps": [
   "Survey: 120 of 200 workers picked at random say yes, so estimate 120 ÷ 200 = 0.6, or 60% of all 1000 workers: about 600.",
   "Observational: Ada records who wears gloves and counts injuries. Fewer injuries among glove wearers could come from something else, like safer jobs.",
   "Experiment: deal 40 parts at random into two groups, 40 ÷ 2 = 20 each, and give one group the new coating. Random assignment balances everything else."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases across the whole academy, one helper you may use once, 80% to pass. Every chapter must already be mastered.",
  "steps": [],
  "terms": []
 }
]
