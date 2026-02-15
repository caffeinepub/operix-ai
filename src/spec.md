# Specification

## Summary
**Goal:** Build a premium, single-page “Operix AI” SaaS landing page with a futuristic dark glassmorphism design and an early-access waitlist signup connected to a persistent backend.

**Planned changes:**
- Create a single-page landing layout with consistent dark theme, glassmorphism panels, clean typography, and neon blue/purple accents; ensure no pricing section or pricing CTAs appear.
- Implement sections in this order with required copy: Hero (exact headline/subheadline/CTA), Problem, Features (exact 5 items), How It Works (3 steps), Dashboard Preview Mockup (static asset), Beta Invite (exact text), Waitlist Signup Form (Full Name + Email Address + “Request Early Access”), Trust/Vision, Footer (Operix AI, contact email, social placeholders).
- Add high-conversion interactions: hero CTA scrolls/focuses to the waitlist form; client-side form validation; clear loading/success/error states without navigation.
- Add backend waitlist support: canister method to submit full name + email, persist entries with created timestamp in stable storage, and reject duplicate emails case-insensitively with structured success/error results.
- Connect the form to the backend using existing actor/React Query patterns (without modifying frontend immutable paths), surfacing readable network/actor errors.
- Add the dashboard preview mockup section with a single prominent static image loaded from `frontend/public/assets/generated`.

**User-visible outcome:** Visitors can view the Operix AI landing page and submit their name and email to join early access; they receive immediate validation and success/error feedback without leaving the page.
