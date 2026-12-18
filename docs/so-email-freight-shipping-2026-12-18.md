# SO email Freight-Shipping correction

Kent requested and authorized correcting the email field after observing a blank Freight line on SO 25424. Select Items and Pricing Freight-Shipping (`freight__1`) and label it Freight-Shipping, replacing Service and Labor Freight (`text772__1`). Keep the existing position after Price Level. Preserve blank values without falling back to the unrelated Freight text field.

Only new email snapshots use this selection. Existing sent/queued email payloads remain immutable, including retries of those snapshots. No database migration, order/settings writes, recipient changes or actual test emails are needed.

The print view imports the email selection. Preserve its prior Freight text-field selection explicitly so this email-only correction does not change printed orders.

Six email unit tests pass, including distinct values in both fields, a blank Freight-Shipping with nonblank Freight, text/HTML rendering, price exclusions, Miles placement and recipient policy. Targeted lint passed. Vercel production build and TypeScript checks passed. Staged and stable-domain checks passed for sign-in, production Clerk identity, stylesheet delivery, signed-out API rejection and protected order access.

Ready release `dpl_HuHDZN9yntUB7Xd347EZEQTEAQHS` was promoted to operations.cartsandparts.com and the live domain verified against that release. Rollback target: `dpl_6z9Dx1jAQzdztBrEJoXHVfa2pmpA`. No database/settings writes or test emails were sent. Source commit/push remains pending; actual delivered-email confirmation can occur on Kent's next normal Send SO Email request.
