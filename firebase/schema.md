# Firebase Schema

Use these Firestore collections for Bridgeyear.

## Authentication

Firebase Auth handles user accounts.

Recommended sign-in method:
- Email and password

## Firestore collections

### `profiles`

Document id:
- Firebase Auth `uid`

Fields:
- `fullName` (string)
- `email` (string)
- `currentStage` (string or null)
- `stream` (string or null)
- `state` (string)
- `goal` (string or null)
- `quizResult` (string or null)
- `quizCompletedAt` (string or null)
- `createdAt` (string)
- `updatedAt` (string)

### `saved_tracks`

Document id:
- `uid_trackId`

Fields:
- `userId` (string)
- `trackId` (string)
- `savedAt` (string)

## Security rules

Recommended rule approach:
- Authenticated users can read and write only their own `profiles/{uid}` document.
- Authenticated users can read and write only `saved_tracks` documents where `userId == request.auth.uid`.
- Deny all unauthenticated reads and writes.