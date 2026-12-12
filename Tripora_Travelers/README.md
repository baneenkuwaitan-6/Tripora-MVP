# Tripora: Traveler site
Compare travel campaigns from several providers in one place. Static HTML/CSS/JS, no backend.

Pages: index, explore, compare (up to 6 campaigns), campaign (book now), my-trips (booking status), login, signup.

## Deploy (GitHub Pages)
Create a repo named `tripora-travelers`, upload these files at the root, then enable Pages (Settings > Pages > main / root).
The provider site is a separate repo named `tripora-providers`. If you use different repo names, edit `PROVIDER_SITE` at the top of `js/data.js` (and `TRAVELER_SITE` in the provider site).

## How the two sites connect
Both are deployed under the same GitHub account, so they share the browser's localStorage. A traveler's booking appears in the provider portal, and the provider's Confirm/Decline appears in the traveler's My Trips page in the same browser. This is an MVP simulation of a shared database.

## Test accounts (for the project team)
Traveler: demo@tripora.com / demo123, or create your own on Sign up.
