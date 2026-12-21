# Tee Rides

Run `npm install` and `npm run dev` from this folder. Use `npm run build` for a production build and `node --test tests\booking.test.js` to check booking selections and estimates.

When deploying the built site, configure the web host to serve `index.html` for application routes such as `/pricing` and `/checkout`. This allows direct links and browser refreshes to reach the React router.

Routes load on demand, while below-the-fold vehicle and review images use browser lazy loading. The intro and main vehicle images load normally so they remain visible promptly.

Page, booking-entry and carousel motion respects the device's reduced-motion preference. Featured vehicles, best sellers and reviews advance automatically, pause on hover or focus, and stop autoplay after manual navigation. Booking navigation is immediate, and content remains visible when scroll animations are unavailable.

The fleet and rate catalog are reconstructed from the available project data. Some listings are proposed and some rates were generated estimates; confirm vehicle details, passenger capacities, availability and prices with the business before use. Booking requests are sent to the team through WhatsApp.

The contact form uses EmailJS. Configure the template's **To Email** field as `{{to_email}}` so it uses the address in `src/config/contact.js`, and test delivery before launch.
