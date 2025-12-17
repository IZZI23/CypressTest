# Cypress E2E Test Task — Auth & Avatar Update

## Goal
Validate the ability to quickly set up a Cypress project and implement stable end-to-end tests that simulate real user behavior: authentication and profile avatar update on a dev environment.

---

## Covered Scenario
Single end-to-end test flow:
1. Login via UI
2. Validation of successful authentication via API response
3. Session persistence after page reload
4. Navigation to profile/settings page
5. Upload of a new avatar image
6. Verification that the avatar was updated
7. Page reload and confirmation that the avatar persists

---

## Tech Stack
- Cypress >= 13
- JavaScript
- Node.js

---

## Project Structure
```
cypress/
  e2e/
    auth-avatar-flow.cy.js
  fixtures/
    avatar.jpg
    avatar2.png
    data_en.json
  support/
    commands/
      clicks.js
      utility.js
    selectors/
      selectorsAuth.js
      selectorsCore.js
      selectorsProfile.js
    commands.js
    e2e.js
```

---

## Installation
```bash
npm install
```

---

## Environment Setup
Create `.env` file using `.env.example` and provide required environment variables (baseUrl, credentials).

---

## Running Tests
Open Cypress Test Runner:
```bash
npx cypress open
```

Run tests in headless mode:
```bash
npx cypress run
```

---

## Implementation Notes
- Authentication and avatar upload are performed through real UI interactions
- File upload is implemented using Cypress native `selectFile`
- Stable selectors are used (`aria-label`, semantic attributes)
- Network synchronization is handled via `cy.intercept` and `cy.wait`
- No hardcoded waits are used
- Test data is stored in fixtures and reused across tests
