# QA report: Direction A, "The Drawing Set" (27 Nov 2026)

## Independent audit: QA-008
- **Reviewer:** a separate subagent with a fresh context, briefed with the skill's fallback QA prompt.
- **Candidate:** commit `234b12d`.
- **Verdict:** **PASS_WITH_LIMITATIONS.** All 9 requirements passed in Chromium. 11 checks passed, 0 failed, and 1 minor finding (P3).
- **Report:** saved verbatim as `delivery/05-quality/qa-reports/QA-008.json`. It passes the skill's validator.

## Follow-up after the audit
| Item | Status |
|---|---|
| FND-001 (P3): the 404 page had no site header | **Fixed:** logo and "Book a first meeting" added |
| Section jumps on the project page landed slightly under the sticky bars | **Fixed:** added scroll offset for the two sticky bars |
| CHK-010: contrast was NOT_RUN in the audit | **I ran a contrast script** over all text on both pages: 0 below WCAG AA |

## Regression after the fixes
Run with `qaB.js` across 2 pages and 4 widths:
- No horizontal overflow, broken images, console errors or tap targets under 24px.
- All links and anchors work.
- The form works and sends nothing.
- The mobile menu and the lightbox work.

## Still not tested
- Safari, Firefox and real phones.
- A screen reader.
- The `_headers` file, which only takes effect on Cloudflare.

Direction B ("Your architect, all the way") is kept at git tag `direction-b`.
