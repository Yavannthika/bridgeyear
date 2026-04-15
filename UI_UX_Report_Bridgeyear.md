# UI/UX Report: Bridgeyear

## 1. Abstract
Bridgeyear is a student consultancy mobile application designed to help learners identify suitable educational and career paths after school. The app combines guided onboarding, category-based exploration, a short personality quiz, and saved track management. The UI/UX approach focuses on clarity, low cognitive load, guided decision-making, and visually consistent interaction patterns. This report summarizes the design goals, interaction model, visual system, information architecture, and usability considerations used in the application.

## 2. Project Overview
Bridgeyear is built with Expo, React Native Paper, and Firebase. It targets students who are deciding between career tracks after Class 10, Class 12, graduation, or while preparing for competitive exams. The product is structured as a guided journey rather than a traditional content-heavy app.

### Core Purpose
- Help students discover relevant career paths.
- Reduce confusion through step-by-step onboarding.
- Offer a structured quiz to infer mindset and preferences.
- Allow users to save useful career tracks for later review.

### Primary User Groups
- Class 10 students choosing a stream or direction.
- Class 12 students selecting degree or exam routes.
- Graduates exploring higher study or job options.
- Working learners seeking certification or exam guidance.

## 3. Design Objectives
The interface was designed around four major objectives:

1. **Clarity**: Present complex career information in small, digestible units.
2. **Guidance**: Lead users through a progressive flow instead of overwhelming them with all content at once.
3. **Trust**: Use a clean, stable visual system with consistent spacing, surfaces, and readable text.
4. **Actionability**: Encourage concrete next steps such as selecting a path, taking the quiz, or saving a track.

## 4. UX Strategy
The application uses a guided decision-making model. Instead of forcing users to browse a large database, it first asks for context, then presents relevant paths.

### 4.1 Progressive Disclosure
Information is revealed only when needed:
- First, the user registers or logs in.
- Next, onboarding gathers stage, interest, state, and goal.
- Then, the main tabs show tracks and quiz features.
- Finally, detailed track pages provide deeper content.

This approach reduces decision fatigue and helps the user focus on one task at a time.

### 4.2 Familiar Navigation Structure
The app uses a tab-based pattern with three main areas:
- Tracks
- Quiz
- Profile

This structure supports quick switching between discovery, assessment, and personal account management.

### 4.3 User-Centred Task Flow
The app is designed around practical tasks rather than abstract browsing:
- Discover a path.
- Assess your personality fit.
- Save a path.
- Review personal details.

This keeps the experience oriented toward the student’s actual goal.

## 5. Visual Design System
The visual language uses a calm academic palette with strong contrast and soft surfaces.

### 5.1 Colour Palette
- Primary: deep navy `#0D3B5C`
- Secondary: teal blue `#1A6A8A`
- Accent: warm amber `#F5A623`
- Background: light grey-blue `#F0F4F7`
- Surface: white `#FFFFFF`
- Text: dark navy-grey `#1A1A2E`
- Secondary text: muted grey-blue `#5A6A7A`
- Error: red `#D32F2F`

### 5.2 Typography
The app uses the Expo default system font through React Native Paper MD3 typography. The type scale is intentionally simple and highly readable. Titles are bold and compact, while descriptive content uses medium-weight, muted text for comfortable scanning.

### 5.3 Shape and Elevation
- Cards use rounded corners for a friendly and modern feel.
- Inputs are slightly smaller in radius for clarity.
- Buttons are more rounded to appear tappable.
- Elevation is kept low to avoid visual clutter.

### 5.4 Visual Tone
The interface is intentionally calm, structured, and educational rather than playful or flashy. This tone supports trust and reduces distraction during a decision-heavy experience.

## 6. Information Architecture
The app information architecture is simple and task-driven.

### Main Structure
- Authentication stack
  - Splash / onboarding
  - Login
  - Register
  - Student info onboarding
- Main app tabs
  - Tracks
  - Quiz
  - Profile

### Tracks Area
The tracks section is organised into:
- Category grid
- Track list by category
- Detailed track page

This hierarchy lets users move from broad exploration to specific action.

### Quiz Area
The quiz section contains:
- Intro screen
- Question flow
- Result screen

The quiz is short and visually guided to keep attention high and completion likely.

### Profile Area
The profile section contains:
- Profile home
- Edit profile
- Saved tracks

This keeps the account area practical and easy to return to.

## 7. Screen-by-Screen UX Analysis

### 7.1 Splash / Onboarding
The onboarding flow introduces the brand and explains the value proposition in three slides. Each slide combines an icon, concise title, and short explanation. The bottom navigation bar with Skip and Next controls makes the flow easy to understand.

**UX value:**
- Helps new users understand the app before committing.
- Builds trust through simple messaging.
- Provides a clear route into login or registration.

### 7.2 Register Screen
The registration screen uses a vertical form with basic validation. It asks only for what is necessary to begin the experience: name, email, password, and confirmation.

**UX value:**
- Low effort to get started.
- Inline validation reduces error risk.
- Keeps account creation focused.

### 7.3 Login Screen
The login screen mirrors the registration layout, reducing the learning curve. Error feedback is shown through a snackbar so the page remains uncluttered.

**UX value:**
- Familiar form structure.
- Fast return access for existing users.
- Clear error recovery.

### 7.4 Student Info Onboarding
This is the most important part of the onboarding flow. It uses four steps to collect:
- Current stage
- Area of interest
- State or location
- Primary goal

The design uses card grids and a progress bar so users can see where they are in the process.

**UX value:**
- Breaks a complex profiling task into manageable steps.
- Gives the user feedback on progress.
- Produces personalised content after completion.

### 7.5 Explore Tracks Screen
The Explore Tracks screen is the main discovery hub. It presents a two-column grid of category cards. Each card includes a badge, title, and path preview.

**UX value:**
- Makes browsing fast.
- Supports scanning on small screens.
- Helps users quickly identify useful categories.

### 7.6 Track List Screen
After selecting a category, the user sees a list of relevant tracks. Each card contains the track name, short description, tags, and a bookmark action.

**UX value:**
- Supports comparison between similar options.
- Tags help the user filter mentally without complex controls.
- Bookmarking provides a lightweight save action.

### 7.7 Track Detail Screen
The track detail screen provides the complete decision-making view. It includes:
- Hero summary
- Overview
- Eligibility
- Pathway steps
- Entrance exams
- Colleges
- Salary range
- Related tracks

**UX value:**
- Turns a broad category into a practical roadmap.
- Gives both high-level and detailed information.
- Helps users compare and evaluate options confidently.

### 7.8 Quiz Flow
The quiz uses short multiple-choice and rating-scale questions with a visible progress indicator. This keeps engagement high and helps the user stay oriented.

**UX value:**
- Encourages completion through brevity.
- Makes the process feel like a guided self-discovery tool.
- Gives a personalised result that increases usefulness.

### 7.9 Quiz Result Screen
The quiz result screen displays a mindset profile, strength tags, and recommended tracks. This connects self-assessment directly to action.

**UX value:**
- Reinforces confidence in the result.
- Links personality traits to real paths.
- Creates a personalised recommendation experience.

### 7.10 Profile Screen
The profile area shows the user’s name, stage badge, quiz result, stats, and shortcuts to saved content.

**UX value:**
- Makes the app feel personally owned.
- Lets the user revisit important data easily.
- Provides utility beyond exploration.

## 8. Accessibility Considerations
The design includes several accessibility-aware decisions:
- Strong contrast between text and background.
- Large touch targets on buttons and cards.
- Clear labels for fields and actions.
- Reduced visual noise through consistent spacing.
- Linear flows that are easier to follow on mobile screens.

Further enhancements could include:
- More explicit screen reader labels.
- Better support for dynamic type scaling.
- Additional focus states for keyboard and accessibility navigation.

## 9. Interaction Design
The interaction model is built around touch-friendly mobile patterns.

### Key Interaction Patterns
- Tappable cards for selection.
- Bottom tab navigation for persistent access.
- Progress bars for onboarding and quiz flow.
- Snackbar alerts for non-blocking feedback.
- Confirmation dialog for destructive actions like logout.

### Motion and Feedback
The app uses restrained animation and feedback. This supports professionalism and avoids distracting the user from content and decisions.

## 10. Technical Implementation Notes
Although this is a UI/UX report, the implementation supports the design goals:
- Expo Router enables structured navigation.
- React Native Paper provides consistent material-style components.
- Firebase supports authentication and Firestore-backed storage for users, profiles, and saved tracks.
- Local persistence is used to preserve state during app usage.

This combination keeps the app modular and practical for student-facing mobile use.

## 11. Strengths of the Design
- Simple and understandable navigation.
- Clear separation between discovery, assessment, and profile management.
- Visually calm and academically suitable theme.
- Good use of progressive disclosure.
- Practical content structure that maps directly to user goals.

## 12. Limitations and Future Improvements
Potential improvements for the next version include:
- Adding richer illustrations or custom icons for each track.
- Introducing stronger filter and search options in the track list.
- Adding language support for Hindi and other regional languages.
- Improving offline handling and data synchronization.
- Adding analytics to understand where users drop off in the flow.

## 13. Conclusion
Bridgeyear is designed as a guided student consultancy experience rather than a generic information app. Its UI/UX system prioritises clarity, progression, and actionability. By combining onboarding, track discovery, a mindset quiz, and profile persistence, the app helps students move from uncertainty to informed action. The interface is suitable for academic submission because it demonstrates a complete mobile product design process: problem definition, information architecture, visual system, interaction design, and user-centred flow.

## 14. Appendix: Screen Summary
- Authentication: Splash, Login, Register, Student Info Onboarding
- Tracks: Explore Tracks, Track List, Track Detail
- Quiz: Intro, Questions, Result
- Profile: Home, Edit, Saved Tracks
