# Roadworks sign-in and widget interaction test plan

## Application Overview

Test plan for the sandbox roadworks site sign-in flow and interaction with a dashboard widget after authentication.

## Test Scenarios

### 1. Authentication and dashboard navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in and access a dashboard widget

**File:** `tests/roadworks-signin.spec.ts`

**Steps:**
  1. Open the URL https://www.sandbox.manage-roadworks.service.gov.uk/
    - expect: The sign-in page loads successfully and displays the sign-in form.
  2. Accept the cookie banner if it appears.
    - expect: The cookie notice is dismissed and the sign-in form remains visible.
  3. Enter the provided email address sscillycounciluser@gmail.com in the email field.
    - expect: The email field contains the entered value.
  4. Enter the password Council_1 in the password field.
    - expect: The password field contains the entered value.
  5. Click the Sign in button.
    - expect: The user is either signed in and taken to the dashboard, or the page shows a relevant authentication message if sign-in fails.
  6. If the dashboard loads, identify a visible widget or interactive card and click it.
    - expect: The selected widget opens or expands as expected, and the page updates without a broken state.
  7. Verify that the page remains usable after the widget interaction.
    - expect: The user can continue navigating or the widget opens in a new or expected view without errors.
