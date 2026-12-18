export default [
 {
  "title": "Period, frequency, amplitude",
  "text": "A periodic signal repeats. The period T is the length of one repeat; the frequency f = 1/T counts repeats per second (hertz). The wave y = 2 sin(2πx/4) repeats every 4 units and peaks at 2, its amplitude.",
  "steps": [
   "The wave starts each cycle at x = 0, 4, 8: period T = 4.",
   "Frequency: 1 ÷ 4 = 0.25 cycles per unit.",
   "First peak where 2πx/4 = π/2, so x = 1, and y = 2 × 1 = 2 (amplitude).",
   "A tone with period 2 ms = 0.002 s has f = 1 ÷ 0.002 = 500 (Hz)."
  ],
  "terms": []
 },
 {
  "title": "Products that cancel",
  "text": "Multiply sin x by sin 2x and the product spends as much area below the axis as above: over [−π, π] it integrates to 0. Two functions whose product integrates to 0 are orthogonal, like perpendicular vectors with dot product 0.",
  "steps": [
   "Product-to-sum: cos(A − B) = cos A cos B + sin A sin B and cos(A + B) = cos A cos B − sin A sin B. Subtract: cos(A − B) − cos(A + B) = 2 sin A sin B.",
   "With A = x and B = 2x: sin x · sin 2x = ½(cos x − cos 3x).",
   "Each cosine runs whole periods on [−π, π], so each integrates to 0.",
   "Total: ½ × (0 − 0) = 0, so sin x and sin 2x are orthogonal."
  ],
  "terms": []
 },
 {
  "title": "A wave made of waves",
  "text": "Almost any periodic signal is a sum f(x) = a₀ + Σ (aₙ cos nx + bₙ sin nx). a₀ is the average level, and orthogonality pulls out each coefficient: aₙ = (1/π)∫ f cos nx dx and bₙ = (1/π)∫ f sin nx dx over [−π, π].",
  "steps": [
   "Square wave: +1 on (0, π), −1 on (−π, 0). It is odd, so every aₙ = 0.",
   "bₙ = (2/π)∫₀^π sin nx dx = (2/π)(1 − cos nπ)/n.",
   "1 − cos 3π = 1 − (−1) = 2 for n = 3, so b₃ = (2/π)(2/3) = 4/(3π). Every odd n works the same way: bₙ = 4/(nπ).",
   "1 − cos 2π = 1 − 1 = 0 for n = 2, so every even bₙ = 0.",
   "b₁ = 4/π ≈ 1.27, b₃ = 4/(3π) ≈ 0.42, b₅ = 4/(5π) ≈ 0.25.",
   "Symmetry first: for an even f, f·sin nx is odd, so every bₙ = 0 (only a₀ and cosines). For an odd f, f·cos nx is odd, so every aₙ = 0 (only sines). Neither: both kinds."
  ],
  "terms": []
 },
 {
  "title": "Choose your mirror",
  "text": "A rod only lives on [0, L], so you decide how f continues onto [−L, 0]. Mirror it as an odd function (orange) and only sines appear; mirror it as an even function (dashed) and only a₀ and cosines appear.",
  "steps": [
   "f(x) = x on [0, 2]. Odd extension: f(−1) = −f(1) = −1, the orange line.",
   "Even extension: f(−1) = f(1) = 1, the dashed |x|.",
   "Odd extension repeated is a sawtooth with jumps; even extension repeated is a triangle wave with none.",
   "No jumps means faster-shrinking coefficients: 1/n² instead of 1/n."
  ],
  "terms": []
 },
 {
  "title": "Harmonics",
  "text": "The nth term of a Fourier series vibrates n times as fast as the first: the nth harmonic. A guitar note at 110 Hz also sounds 220, 330, 440 Hz… Each harmonic's amplitude is √(aₙ² + bₙ²), and the spectrum is the bar chart of those amplitudes.",
  "steps": [
   "Harmonic 3 of 110 Hz: 3 × 110 = 330 (Hz).",
   "The term 3 cos 2x + 4 sin 2x has amplitude √(3² + 4²) = √25 = 5.",
   "The square wave's bars: 4/π ≈ 1.27 at n = 1, 4/(3π) ≈ 0.42 at n = 3, 4/(5π) ≈ 0.25 at n = 5."
  ],
  "terms": []
 },
 {
  "title": "From series to transform",
  "text": "A pulse that repeats every T seconds has harmonics spaced 1/T apart (the bars). Stretch T and the spacing shrinks; let T grow without end (one single pulse) and the bars merge into a smooth curve: the Fourier transform X(f) = ∫ x(t)e^(−2πift) dt.",
  "steps": [
   "10 ms = 0.01 s, so the spacing is 1 ÷ 0.01 = 100 (Hz).",
   "40 ms = 0.04 s, so the spacing is 1 ÷ 0.04 = 25 (Hz): four times denser.",
   "A single pulse never repeats: the spacing 1/T shrinks to 0, a continuous spectrum."
  ],
  "terms": []
 },
 {
  "title": "Do the integral once",
  "text": "X(f) = ∫ x(t)e^(−2πift) dt over all t. Put f = 0 and the exponential is 1, so X(0) is just the area under x(t). A one-sided decay x(t) = e^(−at) for t ≥ 0 gives X(f) = ∫₀^∞ e^(−(a + 2πif)t) dt = 1/(a + 2πif). The inverse transform x(t) = ∫ X(f)e^(2πift) df rebuilds the signal from its spectrum.",
  "steps": [
   "A pulse 5 V high for 0.2 s: X(0) = area = 5 × 0.2 = 1 (V·s).",
   "e^(−4t) for t ≥ 0: a = 4, so X(f) = 1/(4 + 2πif), and X(0) = 1 ÷ 4 = 0.25, the area under the decay (shaded).",
   "The real form: for an even signal the sine part of e^(−2πift) cancels, leaving a Fourier cosine integral 2∫₀^∞ x(t) cos 2πft dt; an odd signal leaves a sine integral."
  ],
  "terms": []
 },
 {
  "title": "Many variables, partial derivatives",
  "text": "Temperature in a rod depends on where (x) and when (t): u(x, t). A partial differential equation links its partial derivatives. The heat equation ∂u/∂t = k ∂²u/∂x² says a point warms when its curve bends up (it is below the average of its neighbours).",
  "steps": [
   "Candidate u = x² + 2t, with k = 1.",
   "∂u/∂t = 2 (hold x fixed).",
   "∂²u/∂x² = 2 (hold t fixed, differentiate twice).",
   "1 × 2 = 2, so k·∂²u/∂x² equals ∂u/∂t: a solution ✓"
  ],
  "terms": []
 },
 {
  "title": "Guess a product",
  "text": "Try u(x, t) = X(x)·T(t). In ∂u/∂t = k ∂²u/∂x² that gives X·T′ = k·X″·T. Divide by kXT: T′/(kT) = X″/X. The left side depends only on t, the right only on x, so both equal one constant, −λ.",
  "steps": [
   "X″/X = −λ gives X″ + λX = 0.",
   "T′/(kT) = −λ gives T′ = −kλT, so T = e^(−kλt).",
   "2 × 9 = 18, so with k = 2 and λ = 9: T′ = −18T and T = e^(−18t)."
  ],
  "terms": []
 },
 {
  "title": "Every mode fades on its own clock",
  "text": "For a rod on [0, π] with both ends in ice, u = Σ Bₙe^(−kn²t) sin nx. Mode n decays at rate kn²: mode 2 four times as fast as mode 1, mode 3 nine times. Wiggly detail vanishes first; the single smooth hump lasts longest.",
  "steps": [
   "k = 1: mode 1 decays like e^(−t), mode 3 like e^(−9t).",
   "At t = 0.5: e^(−0.5) ≈ 0.61, but e^(−4.5) ≈ 0.011.",
   "Rate ratio 9 ÷ 1 = 9: mode 3 is gone while mode 1 is still at 61%. Orange is t = 0, teal is t = 0.5."
  ],
  "terms": []
 },
 {
  "title": "Modes of a string",
  "text": "A string fixed at both ends obeys ∂²u/∂t² = c² ∂²u/∂x². Separation gives modes sin(nπx/L)·cos(nπct/L): standing waves with n humps. Mode n vibrates at fₙ = nc/(2L), a whole-number multiple of the fundamental.",
  "steps": [
   "A guitar string: L = 0.65 m, wave speed c = 143 m/s.",
   "2 × 0.65 = 1.3, so f₁ = 143 ÷ 1.3 = 110 (Hz), the note A.",
   "f₂ = 2 × 110 = 220 (Hz) and f₃ = 3 × 110 = 330 (Hz).",
   "Nodes (where the sine is 0) never move. Antinodes sit midway between nodes, at x = (2j − 1)L/(2n), and swing the most: mode 3 on a 12 m cable has antinodes at 12/6 = 2, 6 and 10 m."
  ],
  "terms": []
 },
 {
  "title": "Expand the start",
  "text": "Separation gives modes Bₙe^(−k(nπ/L)²t) sin(nπx/L), but a real rod starts in any shape f(x). At t = 0 the solution is Σ Bₙ sin(nπx/L) = f(x): the half-range sine series from chapter 4, so Bₙ = (2/L)∫₀ᴸ f(x) sin(nπx/L) dx. A uniform start u₀ gives Bₙ = 4u₀/(nπ) for odd n and 0 for even n.",
  "steps": [
   "∫₀ᴸ sin(nπx/L) dx = (L/(nπ))(1 − cos nπ): 2L/(nπ) for odd n and 0 for even n.",
   "So Bₙ = (2/L) × u₀ × 2L/(nπ) = 4u₀/(nπ) for odd n.",
   "A start of 50° everywhere: 4 × 50 ÷ π = 200/π ≈ 63.7 is B₁, B₂ = 0, and B₃ = 200/(3π) ≈ 21.2.",
   "Three odd modes (teal) already build the flat start, wobbling at the cold ends."
  ],
  "terms": []
 },
 {
  "title": "Insulated ends: cosine modes",
  "text": "Insulated ends mean zero slope: X′(0) = X′(L) = 0. Now X = cos(√λ·x) fits, with √λ·L = nπ, so λₙ = (nπ/L)² for n = 0, 1, 2, … The n = 0 mode X₀ = 1 has λ₀ = 0 and never decays, so u = a₀ + Σ aₙe^(−k(nπ/L)²t) cos(nπx/L) settles to a₀, the average: the insulated-rod fact from The Heat Equation.",
  "steps": [
   "X = cos 2x on [0, π]: X′ = −2 sin 2x, which is 0 at x = 0 and at x = π ✓, and λ = 2² = 4.",
   "Start 30 + 10 cos x + 4 cos 2x with k = 1: u = 30 + 10e^(−t) cos x + 4e^(−4t) cos 2x.",
   "Long after, both cosine terms are gone: u → 30, the average of the start.",
   "The graphs: 1, cos x and cos 2x all leave both ends flat."
  ],
  "terms": []
 },
 {
  "title": "Steady means harmonic",
  "text": "When a plate stops changing, ∂u/∂t = 0 and the heat equation becomes Laplace's equation ∂²u/∂x² + ∂²u/∂y² = 0. Its solutions are harmonic functions: wherever the surface curves up in x, it curves down just as much in y.",
  "steps": [
   "u = x² − y²: ∂²u/∂x² = 2 and ∂²u/∂y² = −2.",
   "Sum: 2 + (−2) = 0 ✓, so it is harmonic.",
   "u = x² + y²: 2 + 2 = 4, not 0, so it is not a steady temperature."
  ],
  "terms": []
 },
 {
  "title": "Rectangle: sines across, sinh up",
  "text": "A plate 0 ≤ x ≤ a, 0 ≤ y ≤ b with three edges at 0 and the top held at f(x). Try u = X(x)Y(y): X″ + λX = 0 with X(0) = X(a) = 0 gives sin(nπx/a), and then Laplace forces Y″ − λY = 0 with Y(0) = 0, which gives sinh(nπy/a). So u = Σ Bₙ sin(nπx/a)·sinh(nπy/a)/sinh(nπb/a), where Bₙ are the sine coefficients of the hot edge.",
  "steps": [
   "Square [0, π] × [0, π] with the top at 10 sin x: only n = 1, so u = 10 sin x · sinh y/sinh π.",
   "Centre (π/2, π/2): 10 × 1 × sinh(π/2)/sinh π = 10 × 2.301 ÷ 11.549 ≈ 2.0.",
   "Why sinh: u must be 0 on the bottom edge (sinh 0 = 0) and grow toward the hot top. sin or cos in y would wiggle, and e^(−y) is not 0 at y = 0.",
   "A uniform 10 on the top edge would give 2.5 at the centre (the four-copies symmetry): the sine edge puts less heat near the corners. The graph is u up the middle line x = π/2."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases, twenty-nine prompts across every chapter: waves and series, spectra and transforms, PDEs and their ends, then heat, strings, plates and discs solved by series, and two problems from outside the Engine. One helper, 80% to pass. Ask what each signal or law is doing before you pick a method.",
  "steps": [],
  "terms": []
 }
]
