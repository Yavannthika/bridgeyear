# Bridgeyear Detailed Project Report

## 1. Introduction
Bridgeyear is a mobile career guidance application designed to help students and young learners make informed decisions about education and career pathways after school, after graduation, or while preparing for competitive examinations. The app reduces uncertainty by combining onboarding, personalized profile collection, a structured career-track explorer, a short mindset quiz, and saved-track management in a single mobile experience.

The core idea behind Bridgeyear is to transform a large and often confusing decision space into a guided journey. Instead of expecting users to search through fragmented information sources, the application collects a small amount of contextual data, recommends relevant categories, and allows users to explore detailed pathways in a consistent format. The result is a student-focused product that balances guidance, personalization, and practical next steps.

Bridgeyear is implemented as an Expo and React Native application with Expo Router for navigation, React Native Paper for UI components, and Firebase for authentication and data storage. This technology combination supports fast development, cross-platform delivery, and a clean interface suitable for mobile-first use.

## 2. Literature Review
Career decision-making applications typically draw from three related areas of research and design practice: guidance systems, recommender-style personalization, and mobile learning interfaces. Bridgeyear aligns with these ideas by using progressive disclosure, personal profiling, and guided exploration.

### 2.1 Career Guidance Systems
Traditional career guidance systems often present long lists of courses, exams, and professions. While information-rich, such systems can overwhelm first-time users. Research and practice in educational technology suggest that students respond better when guidance is staged, contextual, and actionable. Bridgeyear follows this principle by breaking the journey into onboarding, quiz-based exploration, category browsing, and track details.

### 2.2 Personalization in Decision Support
Personalization improves relevance by matching content to user context. In recommendation systems, a small number of signals such as education stage, interest area, location, and goal can dramatically narrow the search space. Bridgeyear uses this model in a lightweight form: the onboarding flow captures the learner’s stage, stream, state, and goal, then uses those inputs to orient the rest of the app experience.

### 2.3 Mobile UX for Complex Information
On mobile devices, complex information must be presented in short, navigable chunks. Interfaces that rely on card layouts, clear hierarchy, and progressive disclosure are easier to use than dense pages with large blocks of text. Bridgeyear reflects this best practice through card-based category grids, short lists, structured detail screens, and bottom-tab navigation.

### 2.4 Quiz-Based Self-Assessment
Short self-assessment quizzes are commonly used in educational apps because they help users reflect on preferences without requiring a deep prior understanding of the subject domain. Bridgeyear’s quiz feature translates responses into mindset profiles such as logical thinker, creative explorer, people person, and organiser. This helps users connect self-perception to practical career categories.

### 2.5 Relevance to the Project
The application is therefore grounded in established UX and ed-tech principles: simplify choice, personalize early, present content in layers, and convert reflection into action. These design ideas support Bridgeyear’s goal of making career planning less intimidating and more structured for mobile users.

## 3. System Analysis

### 3.1 Problem Statement
Students often struggle to identify suitable education and career routes because relevant information is scattered, technical, and difficult to compare. Many learners do not know which stream, exam, course, or career track fits their current stage or long-term goal. This creates decision fatigue and delays planning.

### 3.2 Proposed Solution
Bridgeyear addresses this problem by combining guided onboarding, track discovery, and self-assessment. The app supports users in three main ways:
- It collects basic profile data to personalize the experience.
- It presents categorized tracks in a browsable structure.
- It provides a quiz that maps mindset traits to recommended tracks.

### 3.3 Functional Requirements
The system needs to support the following functions:
- User registration and login.
- User onboarding with stage, interest, state, and goal selection.
- Display of career categories and track lists.
- Detailed career-track pages with eligibility, pathway steps, exams, colleges, salary, and related options.
- A quiz flow with multiple question types.
- Quiz result generation and recommendations.
- Saving tracks to a user profile.
- Profile editing and saved-track review.

### 3.4 Non-Functional Requirements
The application also needs to satisfy the following quality requirements:
- Usability: The app must be easy to navigate on mobile screens.
- Responsiveness: Layouts should work across different screen sizes.
- Maintainability: The codebase should be modular and route-based.
- Performance: Screens should load quickly and interactions should remain smooth.
- Consistency: Visual language should remain stable across all sections.
- Data integrity: Saved user information and track bookmarks should persist reliably.

### 3.5 User Roles
The primary user role is a student or learner. The system assumes a single end-user perspective, but the content supports multiple user stages such as Class 10, Class 12, graduate, and working professional. An administrative role is not currently the focus of the visible app structure.

### 3.6 Constraints and Assumptions
The current application is mobile-first and depends on Firebase for identity and persistence. It assumes the user will be willing to provide a small amount of profile information in exchange for personalization. It also assumes that the track content is curated and structured rather than generated dynamically from external sources.

## 4. System Design

### 4.1 Overall Architecture
Bridgeyear follows a layered mobile application architecture:
- Presentation layer: UI screens built with React Native and React Native Paper.
- Navigation layer: Expo Router file-based navigation with auth and tab-based flows.
- State and data layer: local app state, profile state, and Firebase-backed persistence.
- Content layer: static or semi-static track data, quiz definitions, and category metadata.

### 4.2 Navigation Design
The app is organized into two major areas: authentication and the main application.

Authentication flow:
- Splash / onboarding
- Login
- Register
- Student info onboarding

Main application flow:
- Tracks
- Quiz
- Profile

This structure supports a clear entry sequence and then transitions users into a stable tab-based workspace.

### 4.3 Data Design
The system stores a profile record for each user and a saved-tracks collection for bookmarks. The profile stores fields such as full name, current class or stage, stream, state, goal, and quiz result. Saved tracks store the relationship between user and track so the app can show bookmarked items later.

### 4.4 Screen-Level Design
The design uses reusable patterns across the application:
- Cards for category and track selection.
- Progress bars for onboarding and quiz steps.
- Text inputs and selection controls for forms.
- Tabs for primary navigation.
- Snackbar and dialog patterns for feedback and confirmations.

This consistency improves learnability and reduces the amount of effort needed to move from one feature to another.

### 4.5 Visual Design
The visual system uses a calm academic palette with strong contrast and soft surfaces. The color choices are designed to feel trustworthy rather than flashy. Rounded cards, muted secondary text, and clean spacing create a student-friendly interface that emphasizes clarity.

## 5. Implementation

### 5.1 Technology Stack
Bridgeyear is implemented using the following stack:
- Expo and React Native for cross-platform mobile development.
- Expo Router for file-based navigation.
- React Native Paper for Material-style UI components.
- Firebase for authentication and data persistence.
- TypeScript for static type safety.

### 5.2 Project Structure
The codebase is organized into route groups and feature-oriented folders. The visible structure separates auth screens, tab-based screens, track detail routes, quiz routes, and profile routes. Shared source files under src contain reusable components, data, utilities, theme settings, and types.

### 5.3 Authentication Flow
The auth flow starts with splash and onboarding screens, then moves to login and registration. After account creation, the user completes a short onboarding questionnaire that captures stage, interest, location, and goal. This data supports personalization in later screens.

### 5.4 Tracks Module
The tracks section is the core discovery area. It presents categories such as after Class 10, after Class 12, postgraduate, entrance exams, and support pathways. Users can move from the category grid to a category list and then into a detailed track page. Each track page contains overview information, eligibility, pathway steps, entrance exams, colleges, salary range, and related tracks.

### 5.5 Quiz Module
The quiz module provides a guided self-assessment flow. It uses a progress indicator, multiple-choice cards, and rating-scale prompts. At the end of the quiz, the app maps the result to a mindset profile and recommends track categories that fit the user’s preferences and decision style.

### 5.6 Profile Module
The profile section lets users review and edit their personal details, inspect saved tracks, and revisit quiz results. This turns the app into an ongoing reference tool rather than a one-time questionnaire.

### 5.7 Reusable Components
Implementation efficiency is improved by reusable components such as app headers, category cards, track cards, quiz option cards, empty states, loading overlays, confirmation dialogs, and bookmark controls. These components reduce duplication and keep the interface visually consistent.

### 5.8 State and Persistence
The application uses persistent storage for user account data, profile information, quiz outcomes, and saved tracks. This ensures that the user’s progress and preferences survive app restarts and can be revisited later.

## 6. Testing

### 6.1 Testing Approach
Testing for Bridgeyear can be understood at three levels:
- Functional testing of major screens and flows.
- UI testing of layout, navigation, and component behavior.
- Data-flow testing for profile persistence and saved-track actions.

### 6.2 Functional Test Cases
The following flows are essential to validate:
- Register with valid input and create an account.
- Log in with existing credentials.
- Complete onboarding and confirm profile storage.
- Open track categories, track lists, and track detail pages.
- Save and remove tracks from the profile area.
- Answer quiz questions and view the result screen.
- Edit profile information and verify updates.

### 6.3 UI and UX Validation
The app should be checked for:
- Correct spacing and alignment across major screens.
- Readability of titles, body text, and supporting labels.
- Touch target sizes for cards, buttons, and icons.
- Behavior of progress bars and selection states.
- Clarity of feedback through snackbar messages and dialogs.

### 6.4 Edge Case Checks
Important edge cases include:
- Empty profile fields or invalid registration inputs.
- Network failure during login or save actions.
- No saved tracks present in the profile section.
- Attempting to move forward in the quiz without selecting an answer.
- Returning to a quiz result after initial completion.

### 6.5 Manual Verification Outcome
From the design and implementation structure, the app supports a clear and testable set of user journeys. The flows are deterministic, the routes are separated cleanly, and the reusable components reduce inconsistency. This makes manual testing practical and helps catch navigation or persistence issues early.

## 7. Results and Discussion

### 7.1 Observed Results
The application delivers a coherent guided experience for students exploring academic and career pathways. The user can move from broad orientation to concrete detail without having to confront the entire content set at once. The combination of onboarding, quiz, and tracks creates multiple entry points into the same decision space.

### 7.2 Discussion of Effectiveness
Bridgeyear is effective because it lowers the cognitive burden of career exploration. The onboarding process personalizes the experience without being overly long. The quiz adds reflective value, while the tracks section supplies actionable information. Saved tracks and profile review help convert exploration into repeated use.

### 7.3 Strengths
The main strengths of the system are:
- Clear route structure and predictable navigation.
- Strong visual consistency across screens.
- Good separation between discovery, assessment, and personal account areas.
- Practical feature set for student decision support.
- Mobile-friendly presentation of complex information.

### 7.4 Limitations
The application still has some limitations:
- Track content appears curated rather than dynamically sourced from a large knowledge base.
- Quiz results are helpful but simplified into a small set of mindset profiles.
- Accessibility improvements such as richer screen-reader support and dynamic type handling could be expanded.
- No dedicated admin or content management layer is visible in the current structure.

### 7.5 Interpretation
The results show that the design is suitable for an early-stage student guidance product. It is not trying to solve every career-planning problem at once. Instead, it provides a focused and usable pathway that can later be expanded with richer content, analytics, and personalization.

## 8. Conclusion
Bridgeyear demonstrates how a mobile application can simplify career guidance through structured UX, personalized onboarding, and guided content discovery. By combining track browsing, quiz-based self-assessment, and profile persistence, the system offers a practical way for students to explore education and career options on a mobile device.

The project’s design is consistent with mobile usability principles and supports the needs of learners who want fast, understandable guidance. Its file-based routing, reusable components, and Firebase integration make the implementation maintainable and ready for further development.

## 9. Future Scope
The application can be extended in several meaningful directions:
- Add smarter recommendation logic based on quiz responses, saved behavior, and profile history.
- Expand the track database with more categories, regional options, and updated career data.
- Introduce richer search and filtering across tracks and exams.
- Add offline support for previously viewed tracks and saved content.
- Improve accessibility with stronger screen-reader labels, focus handling, and font scaling.
- Add multilingual support beyond English to make the app accessible to more users.
- Introduce analytics dashboards for understanding user behavior and drop-off points.
- Add an admin content management layer so track data can be updated without code changes.
- Include notifications or reminders for exams, saved paths, and profile completion.
- Provide comparison tools so students can evaluate multiple tracks side by side.

## 10. Final Remarks
Bridgeyear is a focused educational mobile application that combines a simple interface with a meaningful decision-support flow. It is suitable as a foundation for a broader career guidance platform because the current design already covers the key user journeys: account creation, onboarding, exploration, self-assessment, saving, and profile management. With further content expansion and recommendation refinement, the system can evolve into a more comprehensive student guidance product.