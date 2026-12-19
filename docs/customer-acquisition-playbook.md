# Customer acquisition playbook — Pietro Forestieri

**Status:** Operational strategy / test hypotheses. Not claims about current revenue or customers.

## Positioning
**Primary audience for initial 90-day test:** NYC small businesses with duplicated administration, including retail, hospitality and other service operations. Luxury retail, real estate and construction-related coordination demonstrate relevant experience, not an exclusive client segment. Refine sector priority after real conversations.

**Problem:** Disconnected systems, repeated spreadsheet entry and reports consume small-business time. Larger companies often have resources to adapt quickly; smaller teams need affordable, scoped solutions that use existing tools.

**First offer:** Free 30-minute discussion, followed when appropriate by a fixed-scope paid workflow assessment (process map, bottleneck ranking, feasibility and a prioritized improvement shortlist). Implement only a separately approved pilot, train the team and hand over day-to-day operation. Ongoing consulting is optional, not a dependency.

**Professional identity:** Civil & Environmental Engineering background; currently pursuing an M.S. in Project Management. Operations coordination and practical digital integration; do not imply licensed professional engineering services in NY.

## Homepage conversion pathway
1. Retail-focused hero with a single promise and primary CTA to /book.
2. Existing interactive problem selection passes the selected problem to /book?topic=... .
3. Retail workflow demonstration compares hypothetical manual/connected processes, clearly labeled as illustrative.
4. Evidence cards distinguish real hands-on coordination, standalone prototypes and published software.
5. Three clear next steps: Discover, Diagnose, Implement.
6. Engineering + ongoing master's credentials remain prominent.
7. Original technical simulations stay available in collapsed panels.
8. Booking remains served by the existing backend, including Google Calendar availability and real reserved working windows.

## What not to claim
- Never fabricate calendar appointments, testimonials, customers, financial results or savings.
- Never show client-internal screenshots, names, ID numbers or transactions without permission.
- No calculated savings guarantee: all calculators disclose assumptions and exclusions.
- No fake logo: current incorrect imagery is suppressed in site header, booking sidebar and favicon until the owner confirms the correct brand asset.

## 30/60/90-day channel plan
### Days 1–30: validate the initial problem
- Personal outreach: 10 carefully researched retail prospects per week.
- Ask existing trusted contacts for warm introductions and permission-based referrals.
- Publish two evidence-backed case studies without customer secrets.
- Share 2 useful LinkedIn/local community posts per week about retail reporting or operations.
- Verify booking completion with a controlled internal test before sending prospects.
- Record baseline visits, qualified inquiries and calls.

### Days 31–60: generate qualified consultations
- Talk with local POS vendors, IT firms, accountants and business associations about reciprocal referral opportunities; avoid implied endorsements.
- Offer an introductory discussion, then a separate paid and scoped workflow assessment.
- Refine the headline and first deliverable using actual prospect language.
- Compare local visits/referrals with cold outreach conversions.

### Days 61–90: document evidence and repeat
- Turn successful paid assessments into clearly scoped implementation proposals.
- Collect testimonials only from actual clients with consent.
- Publish anonymized verified before/after outcomes where measurable.
- Expand beyond retail only if the data supports it.

## Metrics and definitions
- **Qualified visit:** Ideally user/session from applicable location or interested referral; current analytics installation must be checked before claiming counts.
- **Qualified inquiry:** Relevant business, decision-maker/contact, identifiable problem and a plausible need.
- **Booking start:** Visitor clicks a booking CTA or selects an available slot.
- **Booking confirmed:** Backend confirms an event; button clicks alone are not bookings.
- **Call held:** The scheduled conversation actually occurred.
- **Customer:** A paid engagement was agreed, not just a verbal expression of interest.

Track by channel weekly: targeted outreach, responses, site visits, qualified inquiries, booking starts, completed bookings, calls held, proposals sent, paid customers and attributed revenue (when available).

### Planning targets — not forecasts
| Metric | Days 1–30 | Days 31–60 | Days 61–90 |
| --- | ---: | ---: | ---: |
| Relevant visits | 150 | 250 | 400 |
| Qualified inquiries | 6 | 10 | 16 |
| Calls held | 3 | 5 | 8 |
| Paying customers | 1 | 1 | 2 |

Use these as learning hypotheses. Change them if real funnel evidence differs.

## Analytics implementation notes
The website emits non-identifying browser events via `portfolio:conversion` and pushes them to `dataLayer` only if a provider has already created that array. This alone **does not install GA4 or store server-side events**. Connect approved GA4/GTM and configure privacy policy/consent settings before claiming measured results. Do not push names, emails, freeform form messages or IDs into analytics.

Events: `acquisition_home_view`, `retail_demo_view_change`, `retail_calculator_change`, `booking_cta_click`, `booking_slot_selected`, `booking_confirmed`.

## QA / publishing gates
- `pnpm install && pnpm build && pnpm test` and responsive Playwright smoke tests.
- Manually check desktop, tablet, mobile, reduced-motion and keyboard navigation.
- Test the full problem selection → booking prefill flow.
- Select a slot without submitting a live booking except for an approved controlled test.
- Verify actual appointment confirmation and Google Calendar behavior separately.
- **Do not deploy a replacement logo until the owner identifies the correct existing one.**
