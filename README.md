# Corporate Manavta
A responsive, single-page React + Vite website for corporate event management and hosting.

## Start locally
Extract the ZIP. Open the Corporate-Manasa folder in VS Code, then run:
```
npm install
npm run dev
```

## Production
```
npm run build
npm run preview
```
Deploy the generated dist folder to any static host.

## Before launch
- Enter the verified company email, phone and WhatsApp number in src/config.js. No invented contact details are included.
- Confirm the proposed service descriptions with the client.
- The contact form presently saves an event brief locally. When a verified email is entered, it instead opens a prefilled email draft in the visitor's email app. This is not a backend or automatic delivery. Integrate a real submission API if required.
- The CM logo is converted from the supplied file. The conference hero is illustrative, not evidence of a past client event.
- The service categories are informed by general industry research: https://www.raddindia.com/services/event-management and https://www.cmax.in/services/marketing/events-mice. Website copy is original.
