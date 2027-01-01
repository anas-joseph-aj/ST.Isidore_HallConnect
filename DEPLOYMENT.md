# Publishing St Isidore Church Hall Booking

## Current release status

The current customer and admin pages are static prototypes. They are **not ready for a production public launch yet**:

- Booking, payment, and admin changes still use browser-local demo data.
- The admin application does not yet authenticate against Supabase.
- The customer booking form must be switched from local storage to `create_booking_request`.
- Prices, capacities, policies, and operational contacts must be confirmed by the church before enabling halls.

Do not publish the admin page publicly until the Supabase authentication integration is configured and verified. The Supabase schema in `supabase/schema.sql` is the backend foundation, not a substitute for connecting the current pages to it.

## Supabase setup

1. Create a Supabase project and keep the project URL and publishable (anon) key for the frontend configuration.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Confirm hall capacities, member/non-member rates, advance percentages, refundable deposits, and facilities with the church. The seeded halls are inactive until these values are configured.
4. Disable public sign-ups in Supabase Authentication settings.
5. Set the production site URL and exact redirect URLs in Supabase Authentication settings.
6. Create the first auth user from the Supabase Dashboard. Add its auth user ID to `public.admin_profiles` using the SQL Editor. Only active profiles can administer the system.
7. Set the `SUPABASE_SERVICE_ROLE_KEY` secret for the Edge Functions environment. Never put it in a browser file or public hosting environment variable.
8. Deploy the `manage-admin` Edge Function. Admin invitations are sent by this function; every invited administrator has full access.
9. Connect and test both pages against this project's URL and publishable key. Do not mark the system ready until booking submission, overlap checks, admin edits, payment updates, audit logs, and notifications have been verified against this project.

## Hosting

The app is plain HTML, CSS, and JavaScript, so the two frontends can be hosted as static files:

- Customer site entry: `customer/index.html`
- Admin app entry: `index.html`
- Keep the root `sw.js`, icons, both manifests, and both app folders at their relative paths.
- Serve over HTTPS (or localhost while developing) for PWA installation and browser notifications.
- Configure `/` to serve the admin app only after authentication is connected. Prefer a separate protected admin hostname or deployment once authentication is complete.
- Configure the customer domain to serve `customer/index.html` at `/`.
- Publish privacy, booking terms, cancellation/refund policy, and contact information before accepting real customer data or payments.

## Do not publish secrets

Only a Supabase publishable/anon key may be used by browser code, and only with the row-level security policies enabled. Never publish a service-role key, database password, or private signing key.
