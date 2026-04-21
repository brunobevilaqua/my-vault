// AAA Website - Client-side Data Layer Debug Snippet
// Use in browser DevTools console to inspect Tealium UDO on any page

(function debugAAAdatalayer() {
  if (typeof utag === 'undefined') {
    console.warn('[AAA Debug] Tealium utag not found on this page.');
    return;
  }

  const udo = utag.data || {};
  const events = utag_data || {};

  console.group('[AAA Debug] Tealium Data Layer');
  console.log('Page Type:', udo.page_type || 'unknown');
  console.log('Page Name:', udo.page_name || 'unknown');
  console.log('User ID:', udo.user_id || 'not set');
  console.log('Cart Total:', udo.cart_total_amount || 'N/A');
  console.log('Product IDs:', udo.product_id || []);
  console.groupEnd();

  // Check Pinterest specific variables
  console.group('[AAA Debug] Pinterest Variables');
  console.log('pinterest_event:', udo.pinterest_event || 'not set');
  console.log('order_id:', udo.order_id || 'not set');
  console.log('order_total:', udo.order_total || 'not set');
  console.log('currency:', udo.currency || 'not set');
  console.groupEnd();

  // Listen for future utag.track calls
  const originalTrack = utag.track;
  utag.track = function(type, data) {
    console.log('[AAA Debug] utag.track fired:', type, data);
    return originalTrack.apply(this, arguments);
  };
  console.log('[AAA Debug] utag.track monkey-patched — live events will log above.');
})();
