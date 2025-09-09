# Bug Reports – Template (Samples)

> Replace the examples below with the **real defects** you find while exercising the app and running the tests.

---

## BUG-001 – [SAMPLE] Login with wrong password returns 200 OK (should be 401)
**Severity:** Major | **Priority:** P1  
**Environment:** Windows 11, Node 16.20.2 (app), Node 20.16.0 (tests), Chromium (Playwright), commit `<SHA>`

**Precondition:** user `test@example.com` exists.  
**Steps:**
1. Navigate to `/login`.
2. Enter `test@example.com` + wrong password `Wrong123!`.
3. Click **Login**.
**Expected:** 401 and visible error message; remain on `/login`.  
**Actual:** 200 and navigation to home.
**Evidence:** screenshot + `trace.zip`; API response.  
**Suggestion:** validate credentials in backend and return 401; ensure frontend handles 401 by showing error.

---

## BUG-002 – [SAMPLE] Protected route `/profile` does not redirect to login when unauthenticated
**Severity:** Critical | **Priority:** P1  
**Environment:** same as above

**Steps:**
1. Without an active session, navigate to `/profile`.
**Expected:** redirect to `/login`.  
**Actual:** direct access to profile page.
**Evidence:** screenshot + `trace.zip`.  
**Suggestion:** add auth guard (backend middleware or frontend router guard).

---

## BUG-003 – [SAMPLE] Registration accepts invalid email format
**Severity:** Major | **Priority:** P2  
**Steps:**
1. Go to `/register`.
2. Enter `not-an-email` as email and `P4ssword!` as password.
3. Click **Register**.
**Expected:** client/server validation and 400 response.  
**Actual:** registration is accepted.
**Evidence:** screenshot + API response.  
**Suggestion:** add regex validation in frontend and schema/validator in backend.

---

## BUG-XXX – (Blank template for new issues)
**Severity:**  
**Priority:**  
**Environment:**  
**Precondition:**  
**Steps:**  
**Expected:**  
**Actual:**  
**Evidence:**  
**Suggestion:**  
