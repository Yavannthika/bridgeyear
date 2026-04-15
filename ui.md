# Bridgeyear — Complete UI Plan

> Student consultancy app built with Expo + React Native Paper + Firebase

---

## Design Language

| Token | Value |
|---|---|
| Primary | `#0D3B5C` (deep navy) |
| Secondary | `#1A6A8A` (teal blue) |
| Accent | `#F5A623` (warm amber) |
| Background | `#F0F4F7` (light grey-blue) |
| Surface | `#FFFFFF` |
| Text Primary | `#1A1A2E` |
| Text Secondary | `#5A6A7A` |
| Error | `#D32F2F` |
| Font | Expo default system font + RN Paper MD3 |
| Radius | 12px cards, 8px inputs, 24px buttons |
| Elevation | Paper `elevation={1}` cards, `elevation={4}` FABs |

---

## App Structure Overview

```
App
├── Auth Stack
│   ├── Splash / Onboarding (3 slides)
│   ├── Login
│   ├── Register
│   └── Onboarding — Student Info (multi-step)
│
└── Main Tab Navigator
    ├── Tab 1 — Tracks (default landing)
    ├── Tab 2 — Quiz
    └── Tab 3 — Profile
```

---

## Auth Flow

---

### Screen 1 — Splash / Onboarding

**Purpose:** Brand introduction, value proposition, CTA to register or login.

**Layout:**
- Full-screen pager with 3 slides
- Each slide: Illustration (top 55%) + Title + Subtitle + Dot indicator
- Persistent bottom bar: `Skip` (left) + `Next` / `Get Started` (right)

**Slide content:**

| Slide | Illustration | Title | Subtitle |
|---|---|---|---|
| 1 | Graduation cap icon | "Find your path after school" | "Personalized career guidance for every stage of education" |
| 2 | Quiz / brain icon | "Discover your strengths" | "A short quiz maps your interests to real career tracks" |
| 3 | Roadmap icon | "Explore 8+ career categories" | "From Class 10 to government exams — all in one place" |

**Components:**
- `PagerView` or `FlatList` (horizontal, paginated)
- `Button` (RN Paper) — outlined `Login`, contained `Register`
- Dot indicators: active = primary color, inactive = grey

---

### Screen 2 — Register

**Purpose:** Create account with email/password + basic info.

**Layout:** Single scroll view. Logo top center. Form below.

**Fields:**

| Field | Component | Validation |
|---|---|---|
| Full Name | `TextInput` (outlined) | Required, min 2 chars |
| Email | `TextInput` (outlined, keyboard=email) | Valid email format |
| Password | `TextInput` (outlined, secureEntry) | Min 8 chars |
| Confirm Password | `TextInput` (outlined, secureEntry) | Must match password |

**Actions:**
- `Button` (contained, full-width) — "Create Account"
- `Text` link below — "Already have an account? Login"

**States:**
- Loading: button shows `ActivityIndicator`
- Error: inline `HelperText` (type="error") under each field
- Success: navigate to Onboarding flow

---

### Screen 3 — Login

**Purpose:** Returning user sign in.

**Layout:** Single scroll view. Logo top center. Form below.

**Fields:**

| Field | Component | Validation |
|---|---|---|
| Email | `TextInput` (outlined, keyboard=email) | Valid email |
| Password | `TextInput` (outlined, secureEntry) | Required |

**Actions:**
- `Button` (contained, full-width) — "Login"
- `Text` link — "Forgot password?" (opens modal or navigates to reset screen)
- `Text` link — "New here? Create an account"

**States:**
- Loading spinner on button
- Error banner: `Snackbar` for wrong credentials

---

### Screen 4 — Student Info Onboarding (Multi-Step)

**Purpose:** Collect student context after registration to personalise tracks and quiz.

**Layout:** Progress bar (top) + step content + Next/Back buttons (bottom)

**Step 1 — Current Stage**

Question: "What stage are you at right now?"

Options (tappable cards in 2-column grid):

| Label | Subtitle |
|---|---|
| Class 10 | Currently studying |
| Class 12 | Currently studying |
| After Class 10 | Looking for next step |
| After Class 12 | Looking for next step |
| Graduate | Completed degree |
| Working Professional | Exploring further studies |

Card style: `Surface` with border, icon top-left, label bold, subtitle muted. Selected = primary border + light primary background tint.

---

**Step 2 — Stream / Interest**

Question: "Which area interests you most?"

Options (2-column grid):

| Label | Icon |
|---|---|
| Science & Technology | 🔬 |
| Commerce & Business | 💼 |
| Arts & Humanities | 🎨 |
| Medical & Health | 🏥 |
| Law & Governance | ⚖️ |
| Not Sure Yet | 🤔 |

---

**Step 3 — State / Location**

Question: "Which state are you from?"

Component: `TextInput` with dropdown suggestion list (or a `Menu` picker scrollable list)

Purpose: Surface state-specific colleges, entrance exams, and government job info.

---

**Step 4 — Goal**

Question: "What's your primary goal right now?"

Options (vertical list, single select):

- Get into a good college
- Crack an entrance exam (JEE / NEET / CUET etc.)
- Find a stable government job
- Learn a skill or get certified
- Still exploring options

---

**Navigation:**
- Progress bar fills across 4 steps
- `Back` button (text, left) + `Next` / `Finish` button (contained, right)
- Step 4 "Finish" → writes to Firebase `profiles` document → navigates to `(tabs)/tracks`

---

## Main App — Tab Navigator

**Tab bar config (RN Paper `BottomNavigation`):**

| Tab | Icon | Label | Route |
|---|---|---|---|
| 1 | `map-marker-path` | Tracks | `/(tabs)/tracks` |
| 2 | `brain` | Quiz | `/(tabs)/quiz` |
| 3 | `account` | Profile | `/(tabs)/profile` |

Tab bar background: white. Active icon + label: primary color. Inactive: grey.

---

## Tab 1 — Consultancy Tracks

---

### Screen: Track Categories (Home)

**Purpose:** Entry point to all career path categories. Matches the screenshot provided.

**Layout:**
- Header: `"Explore Tracks"` title + subtitle based on student's stage (e.g. "Paths for Class 12 students")
- 2-column grid of category cards
- Bottom padding to clear tab bar

**Category Cards (8 total):**

| Badge | Title | Subtitle |
|---|---|---|
| 10 | After Class 10th | Streams, diplomas, and first direction choices |
| 12 | After Class 12th | Degrees, entrance routes, and career alignment |
| PG | Post Graduation | Higher studies, specialization, and career tracks |
| EX | Entrance Exams | Exam strategy, syllabus, and attempt planning |
| SK | Other Courses | Skill-based pathways and short-term certifications |
| BC | Bank & Civil Services | Government exam routes and preparation structure |
| SC | SSC | Staff selection commission paths |
| PR | Preparation Support | Study plans, resources, and mentorship |

**Card anatomy:**
- `Surface` card, elevation 1, rounded 12px
- Circular badge (navy bg, white text abbreviation) — top center
- Title: 15px, weight 600
- Subtitle: 12px, muted text, center aligned
- Tap → navigates to Track List for that category

---

### Screen: Track List

**Purpose:** Show all available paths within a selected category.

**Header:**
- Back arrow + Category name
- Short description of category

**Content:**
- `FlatList` of Track Cards (vertical scroll)

**Track Card anatomy:**
- Left: colored icon or subject illustration
- Center: Track name (bold) + short description + tags (e.g. "2 years", "After 12th", "Arts")
- Right: bookmark icon (saves to profile)
- Tap → Track Detail

**Filter bar (optional, horizontal scroll):**
- Chips: All / Science / Commerce / Arts / Vocational

---

### Screen: Track Detail

**Purpose:** Full breakdown of a specific career path.

**Sections:**

1. **Hero** — Track name, icon, one-line tagline, Save/Bookmark button
2. **Overview** — 2–3 sentence description
3. **Eligibility** — What class/stream is required
4. **Pathway Steps** — Numbered stepper (e.g. "Class 12 → JEE → B.Tech → Job")
5. **Key Entrance Exams** — Chips/pills listing relevant exams
6. **Top Colleges** — Horizontal scroll cards (college name + location)
7. **Salary Range** — Simple range bar or text (entry level → senior)
8. **Related Tracks** — 2 horizontal scroll cards

**Bottom action:**
- `Button` (contained) — "Save this track" → saves to user's profile

---

## Tab 2 — Quiz

---

### Screen: Quiz Intro

**Purpose:** Set expectations before starting the quiz.

**Layout:**
- Illustration (center)
- Title: "Discover your mindset"
- Description: what the quiz does, how long it takes (~5 mins, 12 questions)
- Two buttons: `Start Quiz` (contained) + `View past result` (outlined, only if quiz taken before)

---

### Screen: Quiz Questions

**Purpose:** MCQ + rating-scale questions to understand student's personality and preferences.

**Layout:**
- Progress bar (top, fills as questions are answered)
- Question number: "3 of 12"
- Question text (large, centered)
- Answer options (vertical list of tappable option cards)

**Question types:**

**Type A — Multiple choice (choose one):**

Options displayed as full-width cards. Tap to select (highlighted border + checkmark). Example:

> "When faced with a hard problem, what's your first instinct?"
> - Research and read about it
> - Ask someone who knows
> - Try and figure it out yourself
> - Avoid it until necessary

**Type B — Rating scale (1–5):**

Horizontal 5-point scale with labels on each end. Example:

> "How much do you enjoy working with numbers?"
> Not at all ←  ● ○ ○ ○ ○  → Very much

**Navigation:**
- `Back` (text button) + `Next` (contained button, disabled until answered)
- Swipe left/right also supported

---

### Screen: Quiz Result

**Purpose:** Show the student's mindset profile and recommended tracks.

**Sections:**

1. **Result Badge** — Large illustrated badge with profile name (e.g. "The Logical Thinker", "The Creative Explorer", "The People Person", "The Organiser")
2. **Profile Summary** — 3–4 sentence description of the mindset type
3. **Strength Tags** — Chips: e.g. "Analytical", "Detail-oriented", "Problem Solver"
4. **Recommended Tracks** — 3 track cards (links to Track Detail)
5. **Actions** — `Explore all tracks` (contained) + `Retake quiz` (outlined)

**Mindset profiles (4 types):**

| Profile | Traits | Recommended Categories |
|---|---|---|
| The Logical Thinker | Analytical, systematic, data-driven | Science, Engineering, Finance |
| The Creative Explorer | Innovative, visual, expressive | Arts, Design, Media |
| The People Person | Empathetic, communicative, leadership | Management, Social Work, Teaching |
| The Organiser | Methodical, reliable, process-driven | Civil Services, Banking, Admin |

---

## Tab 3 — Profile

---

### Screen: Profile Home

**Layout:**
- Avatar (initials circle, primary bg) + Full name + Class/Stage badge
- Quiz result badge (if taken) — tappable → opens quiz result
- Stats row: Saved Tracks count | Quiz status
- Section list below

**Sections:**

| Section | Action |
|---|---|
| My Information | → Edit Profile screen |
| Saved Tracks | → Saved Tracks screen |
| My Quiz Result | → Quiz Result screen |
| Notifications | Toggle switch |
| App Language | → Language picker (English / Hindi) |
| Logout | Destructive action, shows confirmation dialog |

---

### Screen: Edit Profile

**Fields (pre-filled from onboarding):**

| Field | Component |
|---|---|
| Full Name | `TextInput` (outlined) |
| Current Stage | Dropdown / `Menu` |
| Stream | Dropdown / `Menu` |
| State | `TextInput` with autocomplete |
| Goal | Radio group |

**Actions:**
- `Save Changes` (contained, bottom)
- Dirty state detection — show discard confirmation on back press

---

### Screen: Saved Tracks

**Layout:**
- Header: "Saved Tracks" + count
- `FlatList` of Track Cards (same as in Tracks tab)
- Empty state: illustration + "No saved tracks yet" + CTA to explore

---

## Shared / Global Components

| Component | Description |
|---|---|
| `AppHeader` | Screen title + optional back arrow + optional right action |
| `CategoryCard` | Used in Track Categories grid |
| `TrackCard` | Used in Track List and Saved Tracks |
| `QuizOptionCard` | Single selectable answer card |
| `ProgressBar` | Used in quiz and onboarding |
| `EmptyState` | Illustration + message + CTA button |
| `LoadingOverlay` | Semi-transparent overlay with spinner |
| `ErrorSnackbar` | RN Paper Snackbar for API errors |
| `ConfirmDialog` | RN Paper Dialog for destructive actions |
| `BookmarkButton` | Icon button that toggles saved state with animation |

---

## Navigation Map

```
/                         → redirect based on session
/auth/login               → Login screen
/auth/register            → Register screen
/auth/onboarding          → Student Info (4-step)

/(tabs)/tracks            → Track Categories grid
/(tabs)/tracks/[category] → Track List for category
/(tabs)/tracks/[category]/[id] → Track Detail

/(tabs)/quiz              → Quiz Intro
/(tabs)/quiz/questions    → Quiz Questions
/(tabs)/quiz/result       → Quiz Result

/(tabs)/profile           → Profile Home
/(tabs)/profile/edit      → Edit Profile
/(tabs)/profile/saved     → Saved Tracks
```

---

## Firebase Data Model

### `profiles` document

| Column | Type | Notes |
|---|---|---|
| id | uuid | FK → auth.users |
| full_name | text | |
| current_class | text | '10', '12', 'graduate' etc. |
| stream | text | 'science', 'commerce', 'arts' |
| state | text | Indian state name |
| goal | text | Selected goal string |
| quiz_result | text | Mindset profile type |
| created_at | timestamptz | |

### `saved_tracks` collection

| Column | Type | Notes |
|---|---|---|
| id | uuid | PK |
| user_id | uuid | FK → auth.users |
| track_id | text | Reference to static track data |
| saved_at | timestamptz | |

---

## Screen Count Summary

| Section | Screens |
|---|---|
| Auth | 4 (Splash, Login, Register, Onboarding) |
| Tracks | 3 (Categories, List, Detail) |
| Quiz | 3 (Intro, Questions, Result) |
| Profile | 3 (Home, Edit, Saved) |
| **Total** | **13 screens** |

