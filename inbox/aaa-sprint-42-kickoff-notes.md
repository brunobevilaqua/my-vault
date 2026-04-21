# AAA Sprint 42 Kickoff - Meeting Notes

**Date:** 2026-04-15  
**Attendees:** Bruno (Dev), Sarah (PM - AAA), Marcus (QA)

## Goals for Sprint 42

- Complete Pinterest Tag implementation (AAA-1042)
- Implement Google Ads remarketing list extension
- Fix broken product_id mapping on category pages

## Decisions Made

- Pinterest fix will go to staging by April 18, production April 22
- QA will use Pinterest Pixel Helper + Tealium EventStore for verification
- Google Ads extension will use existing `product_id[]` array from UDO — no new data layer changes needed

## Blockers

- AAA dev team needs to expose `order_id` in the confirmation page UDO before Bruno can complete AAA-1042
- ETA from AAA dev: April 17

## Action Items

| Who | What | By |
|---|---|---|
| Bruno | Implement Pinterest SPA fix | April 18 |
| Bruno | Draft Google Ads extension | April 20 |
| Marcus | Create QA checklist for Pinterest | April 17 |
| Sarah | Chase AAA dev for order_id exposure | April 17 |
