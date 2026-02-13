# Specification

## Summary
**Goal:** Allow anyone to view team registration details via a simple “$sign” security-code flow (code: `000079`) instead of admin/principal-based access.

**Planned changes:**
- Replace the current top-left “Admin Login” entry point with a “$sign” button that opens a security-code dialog (no Internet Identity required).
- Verify the entered code against the static value `000079`; on success, unlock access for the current session and navigate to a protected details view; on failure, show an English “Access denied” error and stay on the current page.
- Add a backend query that returns all team registrations only when provided `000079`; otherwise reject with an Unauthorized/Access denied style error (no admin/authenticateAdmin checks).
- Create a new protected details page showing total registered teams and a list of registrations (team name, WhatsApp number, player UIDs, and payment screenshot preview using existing viewer behavior), including an English empty state.
- Wire the details view to the backend query via a React Query hook with loading and error states, displaying backend “Access denied” errors in English.
- Remove/disable existing admin/principal-based routing/UI access for viewing all registrations so the “$sign” flow is the only way to access the full registrations list (registration submission remains as-is).

**User-visible outcome:** Users see a “$sign” button in the header; entering `000079` opens a registrations details page with team count and full registration info (including payment screenshot previews) without any admin/principal login requirements.
