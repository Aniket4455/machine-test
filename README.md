### Run Backend
cd backend
npm install
npm run dev

### Run Frontend
cd frontend
npm install
npx expo start

# XT Machine Test – React Native Application

## About the Project
This project was developed as part of a machine test assignment.

It is a React Native mobile application that displays a list of images using pagination and includes a form with validations and multipart upload.

The provided API was unstable at times, so proper error handling and fallback logic were implemented to ensure the app remains functional.

---

## Key Features

- Paginated image list using infinite scroll
- Images maintain original aspect ratio with dynamic height
- Multipart form submission using FormData
- Email and phone number validation
- Validation errors clear automatically when user edits input
- Success and failure alerts on API requests
- Dark mode supported using system theme
- Graceful handling of API failure with fallback data

---

## Tech Stack

### Frontend
- React Native (Expo)
- JavaScript
- FlatList
- FormData

### Backend
- Node.js
- Express
- MongoDB
- Multer

---

## Pagination Logic
Pagination is implemented using an offset-based API.
More data is fetched automatically when the user scrolls to the bottom of the list.

---

## Known API Behavior
The provided API occasionally returns empty responses or timeout errors (522).
This has been handled gracefully in the application without crashing the UI.

---

## Submission Contents
- Android release APK
- Source code ZIP
- iOS screen recording demonstrating app functionality

