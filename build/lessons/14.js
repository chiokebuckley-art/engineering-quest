export default [
 {
  "title": "Centre: mean and median",
  "text": "Brick measures five bolts: 48, 50, 51, 49 and 52 mm. The mean shares the total equally; the median is the middle value once sorted. Then one bad reading of 80 arrives.",
  "steps": [
   "Mean: (48 + 50 + 51 + 49 + 52) ÷ 5 = 250 ÷ 5 = 50 mm.",
   "The mean is the balance point of the dots: the gaps from 50 are −2, 0, 1, −1 and 2, and they cancel out.",
   "Sorted 48, 49, 50, 51, 52: the median is 50 mm.",
   "Add 80: (250 + 80) ÷ 6 = 55 mm for the mean, while the median becomes (50 + 51) ÷ 2 = 50.5 mm.",
   "One outlier dragged the mean 5 mm but the median only 0.5 mm."
  ],
  "terms": [
   [
    "data",
    "Data is the set of facts you collect to answer a question. Ask six friends \"What is your favorite color?\" and each answer is one piece of data. Sort and count the answers to find the class favorite."
   ],
   [
    "statistical question",
    "A statistical question is answered by collecting data that vary, then describing their center and spread. \"How tall am I?\" has one answer, but \"How tall are the students in my class?\" has many different answers, so it is statistical."
   ],
   [
    "frequency",
    "Frequency is a count: how often each value shows up. In the line plot of robot sleep, 5 hours has 3 X's, so its frequency is 3. Add all the frequencies and you get how many data values there are: 10."
   ],
   [
    "line plot",
    "A line plot puts each data value as an X above its spot on a number line. Tall stacks show common values, and empty spots show values nobody had. In the robot sleep plot, 5 hours has the most X's and nobody slept 8 hours."
   ]
  ]
 },
 {
  "title": "Count the sample space",
  "text": "Two dials each stop at 1 to 6, so there are 6 × 6 = 36 equally likely outcomes. A probability is (outcomes in the event) ÷ (all outcomes). \"Not A\" has probability 1 − P(A).",
  "steps": [
   "Totals of 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1), which is 6 outcomes.",
   "P(total 7): 6 ÷ 36 = 1/6.",
   "P(not 7): 1 − 1/6 = 5/6."
  ],
  "terms": [
   [
    "two way table",
    "A two-way table counts people by two questions at once: rows for one (like grade) and columns for the other (like favorite activity). Each inside cell counts the people with both answers, and the totals sit at the ends of the rows and columns."
   ],
   [
    "probability",
    "We write it as P(event), using a fraction, a decimal or a percent: P(heads) = 1/2 = 0.5 = 50%. The closer to 1, the more likely the event; nothing is ever below 0 or above 1."
   ],
   [
    "event",
    "An event is something about the result that either happens or does not, like \"the roll is even\". On a die, \"roll an even number\" is the set {2, 4, 6}, so P(even) = 3/6 = 1/2."
   ],
   [
    "outcome",
    "Every spin, roll or draw ends in exactly one outcome. A die has 6 possible outcomes and a coin has 2. Listing the outcomes is the first step toward any probability."
   ]
  ]
 },
 {
  "title": "Given means a smaller whole",
  "text": "Machine A made 120 bolts (6 defective); machine B made 80 (8 defective). \"Given machine B\" throws away every row except B's: B becomes the whole.",
  "steps": [
   "P(defective | B): 8 ÷ 80 = 0.1.",
   "As a formula: P(defective | B) = P(defective and B) ÷ P(B) = (8/200) ÷ (80/200) = 0.1.",
   "P(defective | A): 6 ÷ 120 = 0.05, and overall 14 ÷ 200 = 0.07.",
   "P(B | defective) = 8 ÷ 14 ≈ 0.57: a different question with a different whole.",
   "Independence test: if P(defective | A) = P(defective | B) = P(defective), knowing the machine tells you nothing. Here 0.05 ≠ 0.1, so defects and machines are linked."
  ],
  "terms": [
   [
    "relative frequency",
    "A relative frequency turns a count into a share of the whole: divide by the total. 8 votes out of 20 is 8/20 = 0.4 = 40%. Shares let you compare groups of different sizes, and all the relative frequencies add up to 1 (100%)."
   ],
   [
    "two way table",
    "A two-way table counts people by two questions at once: rows for one (like grade) and columns for the other (like favorite activity). Each inside cell counts the people with both answers, and the totals sit at the ends of the rows and columns."
   ],
   [
    "independent events",
    "A coin has no memory: after heads, the next flip is still 1/2 heads. For independent events you multiply the chances: P(heads, then heads) = 1/2 × 1/2 = 1/4."
   ],
   [
    "tree diagram",
    "Start at one point and branch once for each result of the first step, then branch again from every end for the next step. Each path is one outcome, so counting the ends counts the outcomes: a coin then a die gives 2 × 6 = 12."
   ]
  ]
 },
 {
  "title": "Multiply the choices",
  "text": "Brick's catalogue has 3 bolt sizes, 4 materials and 2 coatings. Every size pairs with every material, and every pair with every coating.",
  "steps": [
   "3 × 4 × 2 = 24 different bolts.",
   "Each level of the tree multiplies the branches."
  ],
  "terms": [
   [
    "sample space",
    "Write it in braces, each outcome once. For two coin flips it is {HH, HT, TH, TT}: 4 outcomes, not 3, because HT and TH are different. A complete list keeps you from missing or double-counting."
   ],
   [
    "compound event",
    "A compound event joins simple events, often with AND. List the combined outcomes with a tree or a table: two coin flips have 4 outcomes, and \"heads and heads\" is just 1 of them, so P(HH) = 1/4."
   ],
   [
    "tree diagram",
    "Start at one point and branch once for each result of the first step, then branch again from every end for the next step. Each path is one outcome, so counting the ends counts the outcomes: a coin then a die gives 2 × 6 = 12."
   ],
   [
    "with without replacement",
    "With replacement, each draw sees the same bag, so the chances stay the same draw after draw. Without replacement the bag shrinks, so the chances change: after one red from 3 red and 2 blue, P(red) is 2/4, not 3/5."
   ]
  ]
 },
 {
  "title": "A distribution lists values and chances",
  "text": "X = defects in one crate. Each possible value gets a probability, and together they add to exactly 1.",
  "steps": [
   "0.5 + 0.3 + 0.15 + 0.05 = 1, so this is a valid distribution.",
   "At least 2 defects: 0.15 + 0.05 = 0.2.",
   "The cdf adds the bars up to x: F(0) = 0.5, F(1) = 0.5 + 0.3 = 0.8, F(2) = 0.8 + 0.15 = 0.95 and F(3) = 1. It is a staircase that ends at 1."
  ],
  "terms": []
 },
 {
  "title": "A joint table",
  "text": "X = 1 when a bolt has a thread flaw and Y = 1 when it has a head flaw. Brick's 100 inspected bolts give the joint probabilities P(x, y) = P(X = x and Y = y): P(0, 0) = 0.76, P(0, 1) = 0.12, P(1, 0) = 0.09 and P(1, 1) = 0.03.",
  "steps": [
   "The four cells add to 1: 0.76 + 0.12 + 0.09 + 0.03 = 1.",
   "Row and column totals are the marginals: P(X = 1) = 0.09 + 0.03 = 0.12 and P(Y = 1) = 0.12 + 0.03 = 0.15.",
   "Given X = 1, rescale that row by its total: P(Y = 1 | X = 1) = 0.03 ÷ 0.12 = 0.25, against 0.15 overall.",
   "Independent means every cell is the product of its totals. Here 0.12 × 0.15 = 0.018, not 0.03: the flaws are linked."
  ],
  "terms": []
 },
 {
  "title": "Binomial: n tries, the same p",
  "text": "Brick samples 4 bolts; each is defective with probability 0.1, independently. One arrangement with exactly 1 bad bolt has probability 0.1 × 0.9³, and C(4, 1) = 4 arrangements say which bolt is bad.",
  "steps": [
   "One arrangement: 0.1 × 0.9 × 0.9 × 0.9 = 0.0729.",
   "Four arrangements: 4 × 0.0729 = 0.2916.",
   "So P(exactly 1 defective) ≈ 0.29."
  ],
  "terms": []
 },
 {
  "title": "Waiting for the first defect",
  "text": "Each bolt off the line is defective with p = 0.1, independently. X = the number of the first defective bolt. Before it come k − 1 good bolts, so P(X = k) = (1 − p)^(k − 1)·p.",
  "steps": [
   "First defect on bolt 3: 0.9 × 0.9 × 0.1 = 0.081.",
   "The mean wait is 1/p: 1 ÷ 0.1 = 10 bolts. More than 5 bolts are needed with probability 0.9⁵ ≈ 0.59.",
   "No memory: after 20 good bolts in a row the next defect is still 10 bolts away on average. A defect is never \"due\".",
   "The bars shrink by 0.9 each step and add to 1: 0.1 + 0.09 + 0.081 + … = 0.1 ÷ (1 − 0.9) = 1, a geometric series."
  ],
  "terms": []
 },
 {
  "title": "Probability is area",
  "text": "A pulse arrives at a random time between 0 and 10 ms, all times equally likely: a flat (uniform) density. The total area must be 1.",
  "steps": [
   "Height: 1 ÷ 10 = 0.1 per ms, so the area is 10 × 0.1 = 1.",
   "P(2 < X < 5) = (5 − 2) × 0.1 = 0.3.",
   "P(X = 3) = 0: a single line has no area."
  ],
  "terms": []
 },
 {
  "title": "z-scores count standard deviations",
  "text": "Brick's bolts are normal with μ = 50 mm and σ = 0.4 mm. A z-score says how many σ a value sits from the mean: z = (x − μ) ÷ σ.",
  "steps": [
   "A 50.8 mm bolt: z = (50.8 − 50) ÷ 0.4 = 2.",
   "A 49.4 mm bolt: z = (49.4 − 50) ÷ 0.4 = −1.5, below the mean.",
   "Any normal turns into the standard normal (mean 0, SD 1) this way."
  ],
  "terms": []
 },
 {
  "title": "Averages are less noisy",
  "text": "Volt's single readings have σ = 12 mV around a true 50 mV. The average of 36 readings wobbles much less: its SD is the standard error σ/√n.",
  "steps": [
   "One reading: SD 12 mV (the wide grey curve).",
   "Average of 36: 12 ÷ √36 = 12 ÷ 6 = 2 mV (the tall teal curve).",
   "Same centre, 6 times narrower.",
   "Why √n: the variances of independent readings add, so the sum of 36 readings has SD 12 × √36 = 12 × 6 = 72 mV. The average divides it by 36: 72 ÷ 36 = 2 mV, which is σ/√n."
  ],
  "terms": [
   [
    "sample population",
    "The population is everyone or everything you want to know about; a sample is the part you actually ask or measure. Asking 50 of a school's 500 students is a sample. A well-chosen sample lets you estimate facts about the whole population."
   ],
   [
    "random sample",
    "A random sample is picked by chance, like drawing ID numbers from a hat, so the person choosing cannot favor anyone. In a simple random sample every group of the same size is equally likely to be chosen, which tends to make the sample look like the population."
   ]
  ]
 },
 {
  "title": "Estimate ± margin",
  "text": "Brick measures 36 bolts: x̄ = 50.3 mm, with process σ = 0.6 mm. A 95% interval reaches 1.96 standard errors either side of x̄.",
  "steps": [
   "SE = 0.6 ÷ √36 = 0.6 ÷ 6 = 0.1 mm.",
   "Margin = 1.96 × 0.1 = 0.196 mm.",
   "Ends: 50.3 − 0.196 = 50.104 mm and 50.3 + 0.196 = 50.496 mm.",
   "x̄ is the point estimate of μ (s estimates σ, and p̂ estimates p). Averaged over many samples, x̄ lands exactly on μ: it is unbiased, and dividing by n − 1 is what makes s² unbiased too."
  ],
  "terms": []
 },
 {
  "title": "Innocent until proven guilty",
  "text": "H₀ says nothing changed (μ = 50 mm); H₁ says it did (μ ≠ 50). Assume H₀ and ask how surprising the data would be. Brick: n = 36, σ = 0.6 mm, x̄ = 50.25 mm.",
  "steps": [
   "SE = 0.6 ÷ √36 = 0.1.",
   "z = (50.25 − 50) ÷ 0.1 = 2.5.",
   "With Φ(2.5) = 0.9938, the two-sided p-value is 2 × (1 − 0.9938) = 0.0124.",
   "One-sided: if Brick only suspects the bolts got longer, H₁: μ > 50 and only the upper tail counts, so p = 1 − 0.9938 = 0.0062. Suspecting shorter bolts gives H₁: μ < 50 and the lower tail.",
   "Choose the side from the suspicion, before seeing the data; a change either way needs the two-sided p."
  ],
  "terms": []
 },
 {
  "title": "Unknown σ: fatter tails",
  "text": "Real labs rarely know σ. Estimating it with the sample SD s adds uncertainty, so (x̄ − μ) ÷ (s/√n) follows a t distribution with n − 1 degrees of freedom (df): a bell with fatter tails (teal, df = 3) than the normal (grey).",
  "steps": [
   "9 readings give df = 9 − 1 = 8, and the 95% multiplier is t* = 2.306 instead of 1.96.",
   "25 readings give df = 24 and t* = 2.064. As n grows, t* falls toward 1.96.",
   "Fatter tails mean wider intervals: the price of not knowing σ."
  ],
  "terms": []
 },
 {
  "title": "The noise of a difference",
  "text": "Two independent sample means each wobble, and the wobbles add: Var(x̄_A − x̄_B) = σ_A²/n_A + σ_B²/n_B. Line A has σ = 0.6 mm and line B σ = 0.8 mm, with 4 bolts from each.",
  "steps": [
   "Line A: 0.6² ÷ 4 = 0.09. Line B: 0.8² ÷ 4 = 0.16.",
   "SE of the difference: √(0.09 + 0.16) = √0.25 = 0.5 mm.",
   "Each line's own SE is 0.3 and 0.4 mm. Subtracting them (0.4 − 0.3 = 0.1) is the trap: a difference is noisier than either part."
  ],
  "terms": []
 },
 {
  "title": "Correlation r",
  "text": "r runs from −1 to 1. Its sign gives the direction of the trend; its size says how tightly the points hug a straight line. Ada's depth readings here have r ≈ 0.98.",
  "steps": [
   "r near 1: tight rising band. r near −1: tight falling band. r near 0: no straight-line trend.",
   "A rough strength scale: |r| of about 0.8 or more is strong, about 0.4 to 0.7 is moderate, and below about 0.3 is weak.",
   "Squared: 0.9 × 0.9 = 0.81, so a line with r = 0.9 explains about 81% of the variation.",
   "Correlation is not causation: a lurking variable can drive both."
  ],
  "terms": [
   [
    "scatter plot",
    "Each point in a scatter plot is one person or thing measured twice: across for one variable and up for the other. If the points drift upward to the right, the two tend to increase together, like height and shoe size."
   ],
   [
    "trend",
    "A trend is the overall direction data move over time, even if some steps go the other way. Monthly sales of 3, 5, 4, 6, 8, 7, 9 have an upward trend despite two dips. A trend line shows the general direction."
   ],
   [
    "association correlation",
    "Two variables are associated when knowing one helps you guess the other. On a scatter plot, points rising to the right show a positive association, points falling to the right a negative one, and a shapeless cloud little or none. Correlation measures how closely the points follow a straight line."
   ],
   [
    "bivariate data",
    "Bivariate means \"two variables\". Each observation gives a pair of values, like one student's height and shoe size, so the data come in pairs. Pairs can be graphed as points on a scatter plot or counted in a two-way table."
   ]
  ]
 },
 {
  "title": "Observed vs expected",
  "text": "Brick logs 60 jams: 30 on the early shift, 20 on the day shift and 10 at night. If the shifts were alike, each would expect 60 ÷ 3 = 20. χ² adds up how far each count is from its expectation.",
  "steps": [
   "Each term is (O − E)² ÷ E: (30 − 20)² ÷ 20 = 5, (20 − 20)² ÷ 20 = 0 and (10 − 20)² ÷ 20 = 5.",
   "χ² = 5 + 0 + 5 = 10.",
   "Always use counts, never percentages: the same pattern in 600 jams gives a χ² ten times as big, because it is stronger evidence."
  ],
  "terms": []
 },
 {
  "title": "Why not many t tests?",
  "text": "Three machines give 3 pairs (A–B, A–C, B–C). Testing each pair at α = 0.05 piles up the false-alarm risk, just like the \"at least one\" rule for alarms.",
  "steps": [
   "P(no false alarm in 3 independent tests) = 0.95³ ≈ 0.857.",
   "P(at least one false alarm) ≈ 1 − 0.857 = 0.143, almost three times α.",
   "With 5 machines there are C(5, 2) = 10 pairs, and 1 − 0.95¹⁰ ≈ 0.40. One-way ANOVA asks a single question instead: are all the means equal?"
  ],
  "terms": []
 },
 {
  "title": "Trial rules",
  "text": "Five phases, thirty-one prompts across every chapter: data and chance, random variables, the normal curve and sampling, inference with comparisons and regression, and a transfer round. One helper, 80% to pass. Before each one, ask: what is random here, and what is given?",
  "steps": [],
  "terms": []
 }
]
