export default [
 {
  "title": "An arrow is its components",
  "text": "v = (3, 2) means 3 across and 2 up. Slide the arrow anywhere and it is the same vector. The arrow from point A to point B is B − A: end minus start. A vector in Rⁿ is a list of n components: (1, 0, 2, −1) lives in R⁴, and adding, scaling and length work slot by slot exactly as in R² and R³.",
  "steps": [
   "v = (3, 2): 3 across, 2 up from the origin.",
   "A = (−4, −3) and B = (−1, −1).",
   "B − A: (−1 − (−4), −1 − (−3)) = (3, 2)",
   "Same components, so the teal arrow from A to B is the same v.",
   "In R⁴: (1, 0, 2, −1) + (0, 3, 1, 1) = (1 + 0, 0 + 3, 2 + 1, −1 + 1) = (1, 3, 3, 0)."
  ],
  "terms": []
 },
 {
  "title": "Mix two arrows",
  "text": "A linear combination a·u + b·v stretches u by a, v by b, then adds. With u = (1, 0) and v = (1, 1): 2u + v = (3, 1).",
  "steps": [
   "2u = 2 × (1, 0) = (2, 0)",
   "2u + v = (2 + 1, 0 + 1) = (3, 1)",
   "On the plot: walk u twice, then v once, and you land on (3, 1)."
  ],
  "terms": []
 },
 {
  "title": "Multiply matching parts, then add",
  "text": "u · v = u₁v₁ + u₂v₂ (+ u₃v₃ in space). The answer is one number, not a vector. It also equals |u||v|cos θ, so it measures how much two arrows agree.",
  "steps": [
   "(2, 3) · (4, −1): multiply x with x, y with y.",
   "2 × 4 + 3 × (−1) = 8 − 3 = 5 (dot product)",
   "In space: (1, 2, 2) · (2, 0, 1) = 2 + 0 + 2 = 4 (dot product)",
   "Positive 5: the two arrows point roughly the same way."
  ],
  "terms": []
 },
 {
  "title": "Rows, then columns",
  "text": "An m × n matrix has m rows and n columns. a₂₃ sits in row 2, column 3: rows first, always. In prompts we write [2 −1; 0 3] for the rows (2, −1) and (0, 3).",
  "steps": [
   "A has 2 rows and 3 columns: 2 × 3 = 6 entries.",
   "a₂₃: go to row 2 (0, 3, 7), then column 3: 7.",
   "a₁₂: row 1 (2, −1, 5), column 2: −1.",
   "a₃₂ does not exist here: A has no row 3."
  ],
  "terms": []
 },
 {
  "title": "Columns are where the basis goes",
  "text": "A 2 × 2 matrix warps the whole plane. Its first column is where e₁ = (1, 0) lands; its second column is where e₂ = (0, 1) lands. Read columns, not rows.",
  "steps": [
   "On the plot, Ae₁ = (2, 0) and Ae₂ = (1, 1).",
   "Stand them up as columns: A = [2 1; 0 1].",
   "Check: A·(1, 0) = 1·(2, 0) + 0·(1, 1) = (2, 0)",
   "Using them as rows would give [2 0; 1 1], a different warp."
  ],
  "terms": []
 },
 {
  "title": "Row times column",
  "text": "Why rows times columns? Column j of AB is A times column j of B: B sends e_j there, then A moves it. Each entry of that column is a row of A dotted with it, so (AB)ᵢⱼ = row i of A · column j of B. An m × n times an n × p needs matching inner sizes and gives m × p.",
  "steps": [
   "Row 1 · column 1: 1 × 2 + 2 × 1 = 4",
   "Row 1 · column 2: 1 × 1 + 2 × (−1) = −1",
   "Row 2: 3 × 2 + 0 × 1 = 6 and 3 × 1 + 0 × (−1) = 3",
   "So AB = [4 −1; 6 3]: 2 × 2 times 2 × 2 gives 2 × 2."
  ],
  "terms": []
 },
 {
  "title": "One system, three views",
  "text": "2x + y = 5 and x − y = 1 are the matrix equation Ax = b with A = [2 1; 1 −1] and b = (5, 1). They also say x·(2, 1) + y·(1, −1) = (5, 1): b is a mix of the columns of A.",
  "steps": [
   "Row 1 of A times (x, y): 2x + y = 5.",
   "Add the two equations: 3x = 5 + 1 = 6, so x = 2.",
   "Then y = 5 − 2 × 2 = 1.",
   "Column view: 2·(2, 1) + 1·(1, −1) = (4 + 1, 2 − 1) = (5, 1)"
  ],
  "terms": []
 },
 {
  "title": "Three legal moves",
  "text": "Swap two rows. Multiply a row by a nonzero number. Add a multiple of one row to another. None of them changes the solutions, and each acts on the WHOLE row, right side included.",
  "steps": [
   "The rows say x + 2y = 5 and 3x + y = 5.",
   "R₂ − 3R₁: 3 − 3 × 1 = 0, 1 − 3 × 2 = −5, 5 − 3 × 5 = −10",
   "x = 1, y = 2 fits before and after: 1 + 2 × 2 = 5 and −5 × 2 = −10.",
   "Skip the right side and you keep 5, not −10: a wrong system."
  ],
  "terms": []
 },
 {
  "title": "ad − bc is an area",
  "text": "For A = [a b; c d], det A = ad − bc. It is the signed area of the parallelogram built on the columns (a, c) and (b, d): the factor by which A scales every area.",
  "steps": [
   "Columns u = (3, 1) and v = (1, 2), so A = [3 1; 1 2].",
   "det A = 3 × 2 − 1 × 1 = 6 − 1 = 5 (determinant)",
   "The parallelogram on the plot has area 5 square units.",
   "A scales every area by 5: 1 (unit square area) × 5 (area factor) = 5 (new area)."
  ],
  "terms": []
 },
 {
  "title": "Row moves are warps",
  "text": "A row swap is a mirror, so det changes sign. Scaling one row by k stretches one direction, so det is multiplied by k. Adding a multiple of one row to another is a shear, so det does not change at all.",
  "steps": [
   "Start: det [1 2; 3 4] = 1 × 4 − 2 × 3 = −2 (determinant).",
   "Swap the rows: det [3 4; 1 2] = 3 × 2 − 4 × 1 = 2, the sign flips.",
   "Row 1 times 3: det [3 6; 3 4] = 3 × 4 − 6 × 3 = −6, three times −2.",
   "R₂ − 3R₁ gives [1 2; 0 −2]: det = 1 × (−2) − 2 × 0 = −2, unchanged."
  ],
  "terms": []
 },
 {
  "title": "Undo the warp",
  "text": "A⁻¹ undoes A: A⁻¹A = AA⁻¹ = I, the identity [1 0; 0 1] that leaves every vector alone. Then Ax = b solves in one step: x = A⁻¹b.",
  "steps": [
   "Row 1 of A · column 1 of A⁻¹: 2 × 1 + 1 × (−1) = 1",
   "Row 1 · column 2: 2 × (−1) + 1 × 2 = 0",
   "Row 2: 1 × 1 + 1 × (−1) = 0 and 1 × (−1) + 1 × 2 = 1",
   "So AA⁻¹ = [1 0; 0 1] = I, as in the panel.",
   "Solve Ax = (3, 2): x = A⁻¹b = (3 − 2, −3 + 4) = (1, 1)"
  ],
  "terms": []
 },
 {
  "title": "Finish the staircase",
  "text": "Echelon form stops at a staircase. Reduced echelon form goes on: scale every pivot to 1, then clear the entries ABOVE each pivot too, working up from the last pivot. Each pivot is then the only nonzero entry in its column, and the answer reads straight off with no back-substitution.",
  "steps": [
   "Start from [1 2 | 5; 0 −5 | −10].",
   "R₂ ÷ (−5): row 2 becomes (0, 1 | 2), since −10 ÷ (−5) = 2",
   "R₁ − 2R₂: row 1 becomes (1, 0 | 1), since 5 − 2 × 2 = 1",
   "Read it off: x = 1 and y = 2. Check: 1 + 2 × 2 = 5"
  ],
  "terms": []
 },
 {
  "title": "Independent means no passengers",
  "text": "Vectors are independent when none is a mix of the others: the only way to get c₁v₁ + c₂v₂ + … = 0 is all c = 0. To test any set, stand the vectors up as the columns of a matrix and row-reduce: a pivot in every column means independent. For n vectors in Rⁿ that is the same as det [v₁ … vₙ] ≠ 0. Three vectors in R² can never be independent: the plane only has room for two directions.",
  "steps": [
   "v₁ + v₂ = (2 + (−1), 1 + 2) = (1, 3), which is v₃.",
   "So 1·v₁ + 1·v₂ − 1·v₃ = 0 with weights that are not all 0: dependent.",
   "v₁ and v₂ alone: det [2 −1; 1 2] = 2 × 2 − (−1) × 1 = 5 (determinant), not 0, so independent."
  ],
  "terms": []
 },
 {
  "title": "Arrows that stay on their line",
  "text": "Most vectors get knocked off their line by a warp. An eigenvector only stretches: Av = λv. The number λ is its eigenvalue, the stretch factor (negative means it flips). The zero vector never counts.",
  "steps": [
   "The warp on the plot is A = [2 1; 1 2].",
   "Av = (2 + 1, 1 + 2) = (3, 3) = 3 × (1, 1): same line, λ = 3 (eigenvalue).",
   "Aw = (2 × 1 + 1 × 0, 1 × 1 + 2 × 0) = (2, 1): knocked off w’s line.",
   "(1, −1) → (2 − 1, 1 − 2) = (1, −1): another eigenvector, λ = 1 (eigenvalue)."
  ],
  "terms": []
 },
 {
  "title": "Coordinates in a new basis",
  "text": "In a basis B = {b₁, b₂}, the coordinates [x]_B are the weights with x = c₁b₁ + c₂b₂. Stand the basis vectors up as the columns of P_B = [b₁ b₂]: then x = P_B[x]_B, and going the other way [x]_B = P_B⁻¹x.",
  "steps": [
   "B = {(1, 1), (1, −1)} and x = (3, 1).",
   "2·(1, 1) + 1·(1, −1) = (2 + 1, 2 − 1) = (3, 1), so [x]_B = (2, 1)",
   "P_B = [1 1; 1 −1] has det = 1 × (−1) − 1 × 1 = −2, so P_B⁻¹ = [1/2 1/2; 1/2 −1/2].",
   "P_B⁻¹x = (3/2 + 1/2, 3/2 − 1/2) = (2, 1): the same coordinates."
  ],
  "terms": []
 },
 {
  "title": "Perpendicular bases make coordinates easy",
  "text": "Nonzero vectors that are all perpendicular to each other form an orthogonal set, and they are automatically independent. In an orthogonal basis the weight on uᵢ is x·uᵢ / uᵢ·uᵢ, the shadow number from the dot chapter: no system to solve. Orthonormal means orthogonal and every length 1; then the weight is just x·uᵢ.",
  "steps": [
   "u₁ = (1, 1) and u₂ = (1, −1): u₁·u₂ = 1 − 1 = 0, so they are orthogonal.",
   "x = (3, 1): x·u₁ = 3 + 1 = 4 and u₁·u₁ = 2, so c₁ = 4 ÷ 2 = 2.",
   "x·u₂ = 3 − 1 = 2 and u₂·u₂ = 2, so c₂ = 2 ÷ 2 = 1.",
   "Check: 2(1, 1) + 1(1, −1) = (2 + 1, 2 − 1) = (3, 1)."
  ],
  "terms": []
 },
 {
  "title": "No exact answer: get closest",
  "text": "With more equations than unknowns, b is usually not in Col A, so Ax = b has no solution. Least squares picks the x̂ that makes Ax̂ the point of Col A closest to b: it makes the sum of the squared errors |b − Ax̂|² as small as possible. Then the error b − Ax̂ is perpendicular to every column of A, the dot chapter's shadow one dimension up.",
  "steps": [
   "Two readings of one length: x = 1 and x = 3, so A = (1, 1) and b = (1, 3).",
   "No x fits both; the closest is x̂ = (1 + 3) ÷ 2 = 2.",
   "Error b − Ax̂ = (1 − 2, 3 − 2) = (−1, 1).",
   "Perpendicular to A: (−1) × 1 + 1 × 1 = 0"
  ],
  "terms": []
 },
 {
  "title": "Symmetric warps stretch along perpendicular axes",
  "text": "A matrix is symmetric when A = Aᵀ: its entries mirror across the main diagonal. The spectral theorem: a symmetric matrix has real eigenvalues and perpendicular eigenvectors, so A = QDQᵀ with an orthogonal Q of unit eigenvectors. The warp just stretches along perpendicular axes.",
  "steps": [
   "A = [2 1; 1 2] has eigenvectors (1, 1) for λ = 3 and (1, −1) for λ = 1.",
   "(1, 1)·(1, −1) = 1 − 1 = 0: perpendicular.",
   "Unit columns: Q = [1/√2 1/√2; 1/√2 −1/√2] and D = [3 0; 0 1].",
   "A 3-4-5 example: [−3 12; 12 4]·(3, 4) = (−9 + 48, 36 + 16) = (39, 52), which is 13 × (3, 4)."
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases, twenty-seven prompts across the whole Grid, one helper you may use once. Pass at 80% or better. Every chapter must already be mastered.",
  "steps": [],
  "terms": []
 }
]
