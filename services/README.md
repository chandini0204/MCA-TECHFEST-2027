# Services Layer

This folder is reserved for backend API clients when the platform moves beyond localStorage.

Suggested modules:

- `events-service.js`
- `registration-service.js`
- `payment-service.js`
- `results-service.js`

Each module should call the backend and return normalized data to the portal pages. Do not place secrets or privileged logic in frontend service files.
