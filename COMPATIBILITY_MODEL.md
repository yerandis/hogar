# Compatibility Model v1 — person ↔ animal

**Status:** Proposed functional definition for the **Extended MVP** (modules M10–M15). Not implemented. Weights, thresholds and wording are `Pending` owner approval (D-12) and should be reviewed with partner organizations before production use.
**Purpose:** give a registered person an *orientative* estimate of how well their living situation and preferences fit an animal's known needs, with reasons they can read. It is **not** a guarantee, **not** a ranking of people, and **never** an adoption decision. The organization always evaluates and decides.

## 1. Principles
1. **Explainable.** Every score is the sum of documented rules; every rule has an ID and a user-readable explanation. No machine learning, no hidden features.
2. **Both sides structured.** Only controlled vocabularies (no free-text parsing). Free text is shown to humans, never scored.
3. **Unknown ≠ bad.** Missing information reduces *reliability*, not the score. Below a coverage threshold, no score is produced.
4. **Needs-based, not label-based.** Not driven by breed, size or age alone. Size and age count only through concrete needs (space, activity) and, softly, through the person's own stated preferences (12% of the total).
5. **No sensitive or protected data.** See §3.
6. **Honest precision.** Stored as an integer, **displayed rounded to the nearest 5** with the word "aprox."; category is the primary message.
7. **Deterministic and versioned.** Same inputs + same `modelVersion` → same output. Any change to weights, thresholds or rules increments `modelVersion` and is documented here.

## 2. Inputs (controlled vocabularies; every field allows "unknown")
"Prefiero no decirlo" / "No lo sé" are stored as *unknown* and behave identically.

### 2.1 Person (`AdopterProfile.answers`)
| Field | Values (ordinal where marked) |
|---|---|
| `housingType` | apartment · house · rural (informs explanations only; **not scored directly**, to avoid stereotyping apartments) |
| `outdoorSpace` (ordinal 0–3) | none · balcony_or_terrace · small_yard · large_yard |
| `indoorSpace` (1–3) | small (<45 m²) · medium (45–90 m²) · large (>90 m²) |
| `hoursAlonePerDay` (1–4) | up_to_2 · 2_to_5 · 5_to_8 · over_8 |
| `dailyActiveTime` (1–4) | up_to_30min · 30_to_60min · 60_to_120min · over_120min (time available for walks/play) |
| `activityLevel` (1–4) | low · moderate · active · very_active |
| `priorExperience` (1–3) | none · some · experienced |
| `specialCareWillingness` (0–2) | none · basic (diet, occasional medication) · extensive (ongoing treatment, mobility support, behavior work) — willingness and ability to dedicate time, **never finances** |
| `childrenAtHome` (multi) | none · age bands: under_6 · 6_to_12 · 13_plus (relevant only to the animal's stated child-compatibility) |
| `otherAnimals` (multi) | none · dogs · cats · other |
| `preferredSpecies` (multi) | dog · cat · other · any |
| `preferredLifeStage` (multi) | puppy · young · adult · senior · any |
| `preferredSize` (multi) | small · medium · large · any |

### 2.2 Animal (`Animal.compatibility`, entered by the organization)
| Field | Values |
|---|---|
| `species`, `lifeStage` (derived from birth date/estimate), `size` | existing fields |
| `energyLevel` (1–4) | low · moderate · high · very_high |
| `dailyExerciseNeed` (1–4) | up_to_30min · 30_to_60min · 60_to_120min · over_120min |
| `maxHoursAlone` (1–4) | up_to_2 · 2_to_5 · 5_to_8 · over_8 |
| `outdoorAccessNeed` (0–2) | not_needed · preferred · required |
| `experienceRequired` (1–3) | first_time_ok · some_experience · experienced_only |
| `socializationNeed` | none · gradual_adaptation · ongoing_work |
| `specialCareLevel` (0–2) | none · basic · extensive (free-text detail shown, not scored) |
| `goodWithChildren` | yes_all · older_children_only (6+) · no · unknown |
| `goodWithDogs` / `goodWithCats` / `goodWithOtherAnimals` | yes · selective · no · unknown |
| `temperamentTags` (multi, descriptive) | calm · playful · sociable · independent · needs_confidence · reactive_or_selective — shown on the profile; they influence the score **only** through `experienceRequired`/`socializationNeed` set by the organization |
| `recommendedEnvironmentNote` | free text, shown only |

Derived `activityDemand` = half-up average of the known values of `energyLevel` and `dailyExerciseNeed` (1–4); if only one is known, that one.

## 3. Data never used (and never collected)
Age, sex/gender, nationality, ethnicity, religion, disability or health of the person or household, marital/family status beyond *children's age bands as they relate to the animal's safety*, sexual orientation, income, occupation, address or exact location, political views. Housing tenure (rent/own) and landlord permission are **not** compatibility inputs; they remain in the request form for the organization to assess. Questionnaire pages state this list in plain language.

## 4. Criteria and weights (total 100)
| ID | Criterion | Weight | Compares |
|---|---|---|---|
| C1 | Actividad y energía | 20 | `activityLevel` ↔ `activityDemand` |
| C2 | Tiempo y atención | 16 | `hoursAlonePerDay` ↔ `maxHoursAlone` (60%) · `dailyActiveTime` ↔ `dailyExerciseNeed` (40%) |
| C3 | Espacio y entorno | 14 | `outdoorSpace` ↔ `outdoorAccessNeed` (60%) · `indoorSpace` ↔ animal `size` (40%) |
| C4 | Experiencia y exigencia | 12 | `priorExperience` ↔ `experienceRequired` (raised to ≥2 if `socializationNeed` = ongoing_work) |
| C5 | Cuidados especiales | 10 | `specialCareWillingness` ↔ `specialCareLevel` |
| C6 | Niños en casa | 8 | `childrenAtHome` ↔ `goodWithChildren` |
| C7 | Otros animales | 8 | `otherAnimals` ↔ `goodWith…` |
| C8 | Tus preferencias | 12 | stated species / life stage / size preferences (soft) |

Sub-score `s` ∈ [0,1] per criterion, from these tables (gap = animal demand minus person capacity unless noted):

**C1** `d = activityLevel − activityDemand`: d≥+3 → 0.70 · +2 → 0.80 · +1 → 0.90 · 0 → 1.00 · −1 → 0.55 · −2 → 0.20 · ≤−3 → 0.00 (**important incompatibility** `ACT_SEVERE`). *Asymmetry on purpose:* an under-stimulated animal is the greater welfare risk.
**C2** alone gap `g = hoursAlone − maxHoursAlone`: ≤0 → 1.00 · 1 → 0.50 · 2 → 0.15 · ≥3 → 0.00 (**important** `TIME_SEVERE`). Active-time gap `h = dailyExerciseNeed − dailyActiveTime`: ≤0 → 1.00 · 1 → 0.60 · 2 → 0.25 · 3 → 0.00. If only one part is known, use it alone.
**C3** outdoor: need 0 → 1.00; need 1 (preferred): none 0.60 · balcony 0.85 · yard ≥ small 1.00; need 2 (required): none 0.10 (**important** `SPACE_OUTDOOR`) · balcony 0.40 · yard ≥ small 1.00. Indoor gap `size − indoorSpace` (small=1…large=3): ≤0 → 1.00 · 1 → 0.65 · 2 → 0.30. Combine known parts proportionally.
**C4** `gap = requiredExperience − priorExperience`: ≤0 → 1.00 · 1 → 0.50 · 2 → 0.10 (**important** `EXP_SEVERE`).
**C5** if the animal needs `none` → 1.00 (known even if the person did not answer). Else `gap = care − willingness`: ≤0 → 1.00 · 1 → 0.40 · 2 → 0.00 (**important** `CARE_SEVERE`).
**C6** applies only if `childrenAtHome` ≠ none. `yes_all` → 1.00 · `older_children_only` → 1.00 if no `under_6`, else 0.00 (**important** `KIDS_YOUNG`) · `no` → 0.00 (**important** `KIDS_NO`) · `unknown` → unknown. No children → *not applicable*.
**C7** applies only to kinds present at home. Per kind: yes 1.00 · selective 0.50 · no 0.00 (**important** `PETS_NO`). Any "no" → score 0; else any unknown → criterion unknown; else min of kinds. No other animals → *not applicable*.
**C8** for each of species / life stage / size where the person chose specific values (not "any") and the animal's value is known: 1 if it matches, 0 if not; `s` = mean. Never produces an important incompatibility. Species preference is also used as a **filter** for recommendations and notifications (a cat is never recommended to someone who wants only dogs).

## 5. Computation
1. Applicable set **A** = criteria not *not applicable*. Known set **K ⊆ A** = criteria computable from both sides.
2. `coverage = Σw(K) / Σw(A)`.
3. **Insufficient information** if `coverage < 0.60` **or** fewer than 3 known criteria among C1–C7. Then **no score** is returned; the result lists what is missing (which person answers, which animal fields). Important incompatibilities found are still reported.
4. `raw = 100 × Σ(w·s over K) / Σw(K)`.
5. If any important incompatibility exists: `raw = min(raw, 45)` and the result states "limitada por una incompatibilidad importante".
6. **Category from `raw`:** Alta ≥ 75 · Media 50–74.9 · Baja < 50.
7. **Displayed number** = `raw` rounded half-up to the nearest 5 **and clamped inside the category's range** (Alta 75–100, Media 50–70, Baja 0–45), so the displayed value never contradicts the category. Always labelled "aprox.".
8. **Reliability:** `completa` if coverage = 1.0; `parcial` otherwise ("Basada en N de M criterios").
9. **Factor status** per criterion: `favorable` s ≥ 0.75 · `atención` 0.35 ≤ s < 0.75 or s < 0.35 without a flag · `importante` when an important-incompatibility rule fired · `sin información` unknown · `no aplica`.

## 6. Output contract
`{ modelVersion, status: "scored" | "insufficient", score (int|null), displayScore (int|null), category: "high"|"medium"|"low"|null, reliability: "complete"|"partial"|null, coverage, capped: bool, criteria: [{ id, weight, status, subScore|null, ruleIds[], personValue, animalValue }], flags: [ruleId], missing: [{ side: "person"|"animal", field }] }`. The UI renders only this contract; explanation text comes from i18n keyed by `ruleId`.

## 7. Explanation templates (Spanish, i18n keys by rule ID)
| Rule | Text |
|---|---|
| `ACT_MATCH` | "Tu nivel de actividad encaja con la energía de {animal}." |
| `ACT_ANIMAL_MORE_ENERGETIC` | "{animal} necesita más actividad de la que indicas." |
| `ACT_SEVERE` | "{animal} necesita mucha más actividad de la que indicas. Es una diferencia importante." |
| `TIME_OK` | "El tiempo que {animal} pasaría solo es compatible con lo que indica la organización." |
| `TIME_LONG_ALONE` | "{animal} tolera menos horas solo de las que indicas." |
| `TIME_SEVERE` | "{animal} no suele tolerar tantas horas solo. Es una diferencia importante." |
| `SPACE_OK` | "Tu espacio encaja con lo que {animal} necesita." |
| `SPACE_OUTDOOR` | "La organización indica que {animal} necesita espacio exterior y no indicas tenerlo." |
| `EXP_OK` / `EXP_GAP` / `EXP_SEVERE` | "Tu experiencia encaja con lo que se pide." / "Se recomienda algo más de experiencia de la que indicas." / "La organización recomienda adoptantes con experiencia previa." |
| `CARE_OK` / `CARE_GAP` / `CARE_SEVERE` | "Puedes asumir los cuidados que necesita {animal}." / "{animal} necesita cuidados especiales que habría que valorar." / "{animal} necesita cuidados especiales extensos y no indicas poder asumirlos." |
| `KIDS_OK` / `KIDS_YOUNG` / `KIDS_NO` | "{animal} convive bien con niños." / "{animal} se lleva bien con niños mayores de 6 años; en tu hogar hay niños más pequeños." / "La organización indica que {animal} no convive con niños." |
| `PETS_OK` / `PETS_SELECTIVE` / `PETS_NO` | "{animal} convive bien con {tipo}." / "{animal} es selectivo con {tipo}; conviene una presentación gradual." / "La organización indica que {animal} no convive con {tipo}." |
| `PREF_MATCH` / `PREF_MISS` | "Coincide con tus preferencias." / "No coincide con tus preferencias de {especie/edad/tamaño}." |
| `UNKNOWN_PERSON` / `UNKNOWN_ANIMAL` | "Completa «{sección}» para calcularlo." / "La organización aún no ha indicado «{campo}»." |

Wording rules: "afinidad estimada", "conviene valorar", "la organización indica". Never: "match perfecto", "100 %", "ideal", "garantizado", "te quiere", "no apto".

## 8. Worked examples (checked against a reference prototype)
| Case | Result |
|---|---|
| **A.** Moderate activity, 2–5 h alone, balcony, medium indoor, some experience, basic care, no children, has a dog; animal: demand 2, max 5–8 h alone, outdoor preferred, medium, some experience, no care, good with children, selective with dogs, matching preferences | raw 94.3 → **95 aprox. · Alta**, coverage 100% (C6 not applicable). Attention item: C7 selective with dogs (s 0.5) |
| **B.** Same as A but young child at home and animal "older children only" | raw would be 86.7, **capped to 45** → **45 aprox. · Baja**, flag `KIDS_YOUNG` |
| **C.** Active level 3, 5–8 h alone, yard, school-age child, has a cat, prefers adult/senior medium dogs; animal: demand 3.5→4 (energy 4, exercise 3), max 2–5 h alone, wants experienced, selective with cats | raw 73.6 → **70 aprox. · Media** (displayed 70, not 75: clamped to category); attention: C1 0.55, C2 0.54, C4 0.50, C7 0.50; no flags |
| **D.** Only activity and preferences answered | coverage 32% → **Información insuficiente**; missing list shown, no number |
| **E.** Low activity, >8 h alone, no outdoor, no experience, young children; animal very energetic, ≤2 h alone, garden required, experienced only, extensive care, not with children | raw 8.4 → **10 aprox. · Baja**; six important incompatibilities listed |

These become golden test cases (§9).

## 9. Quality and governance
- **Unit tests (table-driven, `Hogar.Domain`):** every matrix cell of §4; unknown/N/A handling; coverage threshold boundaries (0.59/0.60, 2/3 known criteria); cap at 45; category/display clamping at 70/75 and 45/50; determinism; golden cases A–E.
- **Property tests:** monotonicity (improving a person capacity never lowers the score); no field outside §2 is read; unknown never increases or decreases the normalized score beyond the documented renormalization.
- **Bias review before release:** run the model over synthetic profiles to confirm results vary only with §2 inputs; review wording with 2–3 partner organizations and, ideally, an animal-behavior professional (D-12).
- **Versioning:** `modelVersion` string in code and shown in the "how we calculate" page; changes require updating this file, golden tests and the release notes. Persisted snapshots (favorites, notifications) store the version used.
- **Transparency page:** public page "Cómo calculamos la afinidad" lists the criteria, what each considers, **qualitative** importance (alta/media), the data never used, and the limitations. Exact weights are in this internal document and may be published at the owner's discretion.

## 10. Limitations text (shown in the UI)
"La afinidad es una estimación orientativa basada en lo que tú y la organización habéis indicado. No garantiza el resultado de una adopción ni sustituye la valoración de la organización, que es quien decide."
