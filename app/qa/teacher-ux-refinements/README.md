# Teacher UX refinements — 12 November 2026

Implemented in the demichong fork, based on synchronized upstream main ff1c5b6.

- Separate teacher/student signup entries; teacher value before signup.
- Optional experience with wording distinct from teaching approach.
- Broad searchable teaching-language catalogue and custom entries.
- Clear checked states for setting format, duration and price later.
- Canvas editing replaces Properties; local block settings and outline deletion retain all dependencies.
- Clear draft/assigned terminology, direct validation recovery, copy recovery, reachable dialog actions and keyboard focus restoration.
- Missing lesson-details message lists missing terms and offers Complete lesson details, preserving the draft and return route.

## Evidence

- `editor-desktop.png`: wide canvas without the redundant panel; local Block settings disclosure.
- `teacher-entry-phone.png`: distinct teacher value screen in the phone preview.
- `missing-lesson-details-desktop.png`: missing format, duration and price, recoverable profile action and fixed dialog footer.

Captures are from the running local app through the in-app browser.

## Verification

96 unit/worker tests; 40 production-build browser checks; three device-routing checks; TypeScript/build; all 28 protected runtime hashes. Three new browser tests exercise canvas configuration/deletion/Undo, quiz recovery/focus/assigned preview, and optional experience plus expanded languages/deferred terms/draft-preserving profile recovery. The final message grammar edit was followed by a production rebuild and rerun of those three tests.

Desktop and simulated phone previews reviewed. Physical-device behavior is unverified. No real account, notification, payment, student delivery or backend synchronization was added. Profile and availability keep their existing preview/session persistence; lesson copies remain browser-local. No deployment was requested.
