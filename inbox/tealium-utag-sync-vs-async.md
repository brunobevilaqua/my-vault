# Tealium utag.sync.js vs utag.js - When to Use Each

Reference note for Tealium implementations.

## utag.js (async - default)

- Loads asynchronously after the page renders
- Does NOT block page load — better performance
- Use for most tags: analytics, remarketing, social pixels

```html
<!-- standard async snippet -->
<script type="text/javascript">
(function(a,b,c,d){
a='//tags.tiqcdn.com/utag/ACCOUNT/PROFILE/ENVIRONMENT/utag.js';
// ...
})(window,document,'script','dataLayer');
</script>
```

## utag.sync.js (synchronous)

- Blocks rendering until loaded
- Use ONLY for tags that must fire before the page renders
- Common use case: A/B testing tools (VWO, Optimizely), flicker-prevention snippets

## Rule of thumb

> Use utag.js by default. Only switch to utag.sync.js if a vendor explicitly requires synchronous execution and you understand the performance trade-off.

## Performance impact

- utag.sync.js adds ~100-300ms to Time to First Byte perceived by user
- Always discuss with client before using sync on production

## AAA context

Currently using async only. No A/B testing tool requiring sync as of Sprint 42.
