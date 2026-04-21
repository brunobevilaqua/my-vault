# AAA-1042 - Pinterest Tag Not Firing on Checkout

**Project:** AAA  
**Tool:** Tealium  
**Priority:** High  
**Status:** In Progress

## Description

Pinterest base tag is not firing on the `/checkout/confirmation` page. The tag was implemented via Tealium iQ but the `PageView` event is missing from Pinterest's test mode after the order confirmation step.

## Steps to Reproduce

1. Add item to cart on AAA website
2. Proceed to checkout
3. Complete order
4. Check Pinterest Pixel Helper — no `PageView` event logged on confirmation page

## Acceptance Criteria

- Pinterest `PageView` fires on every page
- Pinterest `Checkout` event fires on `/checkout/confirmation` with correct `value` and `currency` parameters
- Verified via Pinterest Pixel Helper and Tealium Event Store

## Notes

Tealium load rule currently set to `All Pages` but the confirmation page uses a SPA transition, not a full page reload.
