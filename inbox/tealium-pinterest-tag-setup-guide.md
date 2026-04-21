# Tealium - Pinterest Tag Setup Guide for AAA

Source: Internal documentation shared by the AAA digital team.

## Overview

Pinterest Ads tag implementation on AAA's website uses Tealium iQ Tag Management. The base code and event tracking are managed via Tealium extensions and load rules.

## Tag Configuration

- **Tag Template:** Pinterest Ads (native Tealium marketplace tag)
- **Advertiser ID:** `ACT_XXXXX` (replace with actual)
- **Load Rule:** All Pages + SPA virtual page view extension

## Standard Events Implemented

| Event | Trigger | Required Parameters |
|---|---|---|
| PageView | Every page / virtual page | — |
| AddToCart | UDO event `cart_add` | `value`, `currency`, `content_ids` |
| Checkout | UDO event `order_complete` | `value`, `currency`, `order_id` |

## SPA Handling

Because AAA's checkout is a React SPA, a Tealium JavaScript extension re-fires the Pinterest base tag on route change using `history.pushState` override.

## Known Issues

- Confirmation page sometimes misses `PageView` due to race condition between route change and Tealium utag.view() call. Workaround: add 300ms delay in the extension.
