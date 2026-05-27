// ─── Mock AI responses (no API key needed) ────────────────────────────────────
// Each function returns a realistic response string for its feature.
// The simulateStream helper types it out word-by-word just like the real API.
// When you're ready to use the real Claude API, swap this file with the
// real version in README.md and add your key.

// Pause between words in ms — makes it feel like real streaming
const WORD_DELAY = 28

/** Types out text word-by-word, calling onChunk for each piece. */
async function simulateStream(text, onChunk) {
  const words = text.split(' ')
  for (const word of words) {
    onChunk(word + ' ')
    await new Promise((r) => setTimeout(r, WORD_DELAY))
  }
}

// ─── Detect which feature is being called from the prompt ────────────────────

function detectFeature(prompt) {
  const p = prompt.toLowerCase()
  if (p.includes('sports medicine') || p.includes('injury risk'))   return 'injury'
  if (p.includes('strength and conditioning') || p.includes('training plan')) return 'training'
  if (p.includes('sports nutritionist') || p.includes('meal plan')) return 'nutrition'
  if (p.includes('progress') || p.includes('trend'))                return 'progress'
  return 'analyzer'
}

// ─── Extract values from prompt for personalised responses ───────────────────

function extract(prompt, key) {
  const match = prompt.match(new RegExp(`${key}[:\\s]+([\\w\\s&]+?)(?:\\n|,|$)`, 'i'))
  return match ? match[1].trim() : null
}

// ─── Mock responses ───────────────────────────────────────────────────────────

function mockAnalyzer(prompt) {
  const sport    = extract(prompt, 'sport')    || 'your sport'
  const position = extract(prompt, 'position') || 'your position'
  const speed    = extract(prompt, 'speed')    || '7'
  const stamina  = extract(prompt, 'stamina')  || '6'
  const strength = extract(prompt, 'strength') || '6'

  return `OVERALL ASSESSMENT
You are a ${position} in ${sport} with a solid foundation but clear room to push into the elite tier. Your stamina score of ${stamina}/10 is your biggest limiter right now — it's capping everything else you can do on the field. With focused work over 6–8 weeks, you can realistically add 15–20% to your overall output.

KEY STRENGTHS
1. Speed (${speed}/10) — Your acceleration profile is above average for your position. You have a natural fast-twitch advantage that, if trained properly, can become a genuine weapon.
2. Coachability baseline — The fact that you're tracking and analyzing your metrics puts you in the top 20% of athletes in terms of self-awareness. That's a real competitive edge.

CRITICAL WEAKNESSES TO FIX
1. Stamina (${stamina}/10) — This is your ceiling. A ${position} who fades in the second half loses all their physical advantages. Fix: Add 2× weekly Zone 2 cardio sessions (30–40 min at 65% max heart rate). Do this for 4 weeks before adding intensity.
2. Strength (${strength}/10) — Relative strength to bodyweight needs work. Fix: Prioritise compound lifts — squat, deadlift, and single-leg work. 3× per week, progressive overload every session.
3. Recovery gaps — High training load without structured recovery causes plateau. Fix: Add one full rest day and one active recovery day per week. Non-negotiable.

PRIORITY FOCUS — NEXT 4 WEEKS
Week 1–2: Aerobic base. Zone 2 cardio + mobility. No max-effort sessions.
Week 3–4: Introduce strength sessions. Keep cardio but reduce volume by 20%.
Track your resting heart rate every morning — if it rises 5+ BPM above baseline, take a rest day.

ELITE TECHNIQUE INSIGHT
The best ${position} players in the world don't train harder — they train with more intent. Every rep should have a specific goal: faster, more explosive, better position. Mindless volume is what keeps good athletes from becoming great ones.`
}

function mockInjury(prompt) {
  const sport    = extract(prompt, 'sport')  || 'your sport'
  const sleep    = extract(prompt, 'sleep')  || '7'
  const hydration = extract(prompt, 'hydration') || '7'

  const riskLevel = Number(sleep) < 6 || Number(hydration) < 5 ? 'HIGH' : Number(sleep) < 7 ? 'MODERATE' : 'LOW'

  return `INJURY RISK LEVEL: ${riskLevel}

Based on your data, here is your full injury risk assessment for ${sport}.

TOP 3 INJURY RISKS

1. Muscle strain / tear — 45% likelihood
Your combination of training frequency and recovery metrics suggests your muscles are not fully repairing between sessions. Micro-tears accumulate and become macro-tears without enough rest.

2. Overuse tendinopathy — 35% likelihood
Repetitive loading without adequate recovery leads to tendon breakdown over time. This is silent — you won't feel it until it's serious. Common sites: Achilles, patellar tendon, rotator cuff.

3. Stress fracture — 20% likelihood (if training on hard surfaces)
Low hydration (${hydration}/10) reduces bone density recovery rate. Combined with high training frequency, stress fractures become a real risk after 6–8 weeks.

EARLY WARNING SIGNS TO WATCH
- Pain that is still present the morning after training (not normal soreness)
- Swelling around any joint that doesn't reduce within 24 hours
- Sharp pain vs dull ache — sharp always means stop immediately
- Sleep quality declining despite same schedule

7-DAY PREVENTION PROTOCOL

Day 1 — Mobility assessment: 20 min full body stretching, identify tight areas
Day 2 — Training as normal but reduce intensity by 15%
Day 3 — Active recovery: swimming or cycling 20 min, foam rolling 15 min
Day 4 — Strength training with focus on stabiliser muscles (single-leg exercises)
Day 5 — Rest day. Complete rest. No "light jog." Rest.
Day 6 — Return to normal training, monitor how body responds
Day 7 — Ice bath or contrast shower, full body mobility, sleep 8+ hours

Sleep target: minimum 8 hours. You reported ${sleep} hours — aim to add 45 minutes this week.
Hydration target: bodyweight (kg) × 35ml per day minimum.

WHEN TO SEE A PROFESSIONAL
See a physio immediately if: pain persists more than 3 days, you hear/feel a pop, or any joint swells. Don't train through sharp pain. Ever.`
}

function mockTraining(prompt) {
  const sport  = extract(prompt, 'sport')  || 'your sport'
  const goal   = extract(prompt, 'goal')   || 'performance'
  const weeks  = extract(prompt, 'detailed') || '4'

  return `${weeks.toUpperCase()}-WEEK TRAINING PLAN
Sport: ${sport} | Goal: ${goal}

━━━━━━━━━━━━━━━━━━━━━━━━
WEEK 1: BUILD THE BASE
Theme: Aerobic foundation + movement quality
━━━━━━━━━━━━━━━━━━━━━━━━

Monday — Strength (60 min)
• Squat: 4 × 6 @ 70% 1RM, rest 2 min
• Romanian Deadlift: 3 × 8, rest 90 sec
• Single-leg press: 3 × 10 each side
• Core: Plank 3 × 45 sec, Dead bug 3 × 10

Tuesday — Conditioning (45 min)
• Warm-up: 10 min easy jog
• Zone 2 cardio: 30 min at 65% max heart rate
• Cool-down: 5 min walk + stretch

Wednesday — Rest / Active Recovery
• 20 min walk, foam rolling, mobility work

Thursday — Speed & Agility (50 min)
• Dynamic warm-up: 15 min
• Sprint drills: 6 × 30m, full recovery between
• Lateral shuffle: 4 × 20m
• Cone agility course: 3 rounds

Friday — Strength (60 min)
• Bench press or push variation: 4 × 6
• Bent-over row: 4 × 8
• Overhead press: 3 × 10
• Pull-ups or lat pulldown: 3 × 8–10

Saturday — Sport-specific practice (90 min)
• Drills and technique work specific to ${sport}
• Focus on quality over intensity this week

Sunday — Full Rest
• No training. Sleep 8–9 hours.

━━━━━━━━━━━━━━━━━━━━━━━━
WEEK 2: ADD VOLUME
Theme: Same structure, 10% more volume
━━━━━━━━━━━━━━━━━━━━━━━━
Same days as Week 1. Increase:
• Strength sets: add 1 set to main lifts
• Conditioning: extend Zone 2 to 35 min
• Sprint reps: increase to 8 × 30m
• Monitor recovery daily

━━━━━━━━━━━━━━━━━━━━━━━━
WEEK 3: INTENSITY SHIFT
Theme: Replace volume with intensity
━━━━━━━━━━━━━━━━━━━━━━━━
Monday — Strength (heavy)
• Squat: 5 × 3 @ 82% 1RM
• Deadlift: 4 × 4 @ 80% 1RM
• Accessory work: 2 exercises only

Thursday — High Intensity Conditioning
• Replace Zone 2 with: 8 × 200m sprints, 90 sec rest between
• Total work time: 35 min

━━━━━━━━━━━━━━━━━━━━━━━━
WEEK 4: DELOAD & TEST
Theme: Reduce load, measure progress
━━━━━━━━━━━━━━━━━━━━━━━━
• Cut all volume by 40%
• Keep intensity — fewer sets, same weight
• Test: time a 30m sprint, max pull-ups, 1-mile run
• Compare to Week 1 baseline
• This week prepares your body for the next training block

PROGRESSIVE OVERLOAD RULE
Add weight only when you complete all reps with perfect form.
Never sacrifice technique for load. Form first, always.

RECOVERY PROTOCOL (every week)
• Sleep: 7.5–9 hours minimum
• Hydration: 35–40ml per kg bodyweight
• Post-session: 20–30g protein within 30 minutes
• Weekly: one contrast shower (hot 3 min / cold 1 min, × 4 rounds)`
}

function mockNutrition(prompt) {
  const sport   = extract(prompt, 'sport')   || 'your sport'
  const weight  = extract(prompt, 'weight')  || '80'
  const goal    = extract(prompt, 'goal')    || 'performance'

  const w       = Number(weight) || 80
  const calories = Math.round(w * 38)
  const protein  = Math.round(w * 2.2)
  const carbs    = Math.round(w * 5.5)
  const fats     = Math.round(w * 1.2)

  return `DAILY NUTRITION PLAN
Sport: ${sport} | Body weight: ${w}kg | Goal: ${goal}

━━━━━━━━━━━━━━━━━━
DAILY TARGETS
━━━━━━━━━━━━━━━━━━
Calories: ${calories} kcal
Protein:  ${protein}g
Carbs:    ${carbs}g
Fats:     ${fats}g

━━━━━━━━━━━━━━━━━━
MEAL PLAN
━━━━━━━━━━━━━━━━━━

🌅 PRE-WORKOUT (60–90 min before training)
• 80g oats with banana and honey
• 200ml skimmed milk or oat milk
• 1 espresso (optional — caffeine 30–45 min before)
Why: Fast carbs for energy, low fat to avoid slowing digestion.

🍳 BREAKFAST (after morning training, or 7–8am)
• 4 whole eggs scrambled
• 2 slices wholegrain toast
• 1 avocado (half)
• 200ml orange juice
Macros: ~680 kcal | 38g protein | 52g carbs | 28g fats

🥙 LUNCH (12–1pm)
• 200g chicken breast or 180g salmon
• 150g brown rice (cooked weight)
• Large mixed salad with olive oil dressing
• 1 apple
Macros: ~720 kcal | 52g protein | 68g carbs | 18g fats

🍫 AFTERNOON SNACK (3–4pm)
• Greek yoghurt (200g, full fat)
• 30g mixed nuts
• Handful of blueberries
Macros: ~380 kcal | 20g protein | 22g carbs | 22g fats

🍽️ DINNER (7–8pm)
• 200g lean beef mince or turkey
• 200g sweet potato
• Steamed broccoli and green beans (unlimited)
• 1 tbsp olive oil for cooking
Macros: ~650 kcal | 48g protein | 55g carbs | 18g fats

💪 POST-WORKOUT (within 30 min of training)
• Whey protein shake: 30–40g protein
• 1 large banana
• 300ml water
Why: Fast protein + simple carbs = maximum muscle recovery window.

━━━━━━━━━━━━━━━━━━
HYDRATION PROTOCOL
━━━━━━━━━━━━━━━━━━
• Total daily: ${Math.round(w * 38 / 1000 * 0.9)}L minimum
• Pre-training: 500ml in the 2 hours before
• During training: 150–200ml every 20 minutes
• Post-training: 500ml + electrolytes within 1 hour
• Electrolytes: sodium, potassium, magnesium — especially on hot days or heavy sweat sessions

━━━━━━━━━━━━━━━━━━
TOP 3 SUPPLEMENTS
━━━━━━━━━━━━━━━━━━
1. Creatine Monohydrate — 5g daily (any time, consistency matters)
   → Proven to increase strength and power output by 5–15%

2. Whey Protein — 30–40g post-workout
   → Only if you struggle to hit protein targets from food alone

3. Vitamin D3 + K2 — 2000–4000 IU daily with food
   → Most athletes are deficient; impacts bone health, immune function, and testosterone

━━━━━━━━━━━━━━━━━━
FOODS TO AVOID
━━━━━━━━━━━━━━━━━━
✗ Alcohol — destroys sleep quality and protein synthesis for 48–72 hours
✗ Fried foods on training days — slows digestion, kills energy
✗ Sugary drinks (except post-workout) — crash your energy mid-session
✗ Heavy meals within 2 hours of training — blood goes to digestion, not muscles`
}

function mockProgress(prompt) {
  return `PROGRESS ANALYSIS

Overall trend: You are showing a positive upward trajectory across all three key metrics. The consistency of your logging alone puts you ahead of 80% of athletes — most people only track when things are going well.

Metric needing most attention: Stamina is improving slowest relative to speed and strength. This is common — aerobic adaptations take 4–6 weeks longer than strength gains. Don't be discouraged, but do prioritise it.

Recommendation for next week: Add one dedicated Zone 2 session (30–35 min at a pace where you can hold a conversation, but just barely). Do this on a day after a rest day so you're fresh. Log how your resting heart rate responds the next morning — if it drops even 1–2 BPM over two weeks, the aerobic work is doing its job.

Keep going. The athletes who log consistently are the ones who improve consistently. The data doesn't lie.`
}

// ─── Main export ──────────────────────────────────────────────────────────────

export async function callClaude(prompt, onChunk) {
  // Small delay to simulate network latency — feels more realistic
  await new Promise((r) => setTimeout(r, 600))

  const feature = detectFeature(prompt)

  const responses = {
    analyzer: mockAnalyzer,
    injury:   mockInjury,
    training: mockTraining,
    nutrition: mockNutrition,
    progress: mockProgress,
  }

  const text = (responses[feature] ?? mockAnalyzer)(prompt)
  await simulateStream(text, onChunk)
}
