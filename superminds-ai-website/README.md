# SuperMinds AI Solutions — React website

A responsive, reference-inspired company website built with React, Vite, Framer Motion and Lucide icons. It uses an original SuperMinds visual identity and content.

## 1. Requirements

- Node.js 20.19+ or 22.12+
- npm
- VS Code (recommended)

Check your installation:

```bash
node -v
npm -v
```

## 2. Run locally

1. Extract this ZIP file.
2. Open the `superminds-ai-website` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (normally http://localhost:5173).

## 3. Create a production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist` folder.

## 4. Before publishing

Please customize these items in `src/App.jsx`:

- Replace “Add your business email” with your real business email.
- Add your actual phone number if you want it displayed.
- Replace the social links with your official company profile URLs.
- Review all service descriptions and confirm they match the services you intend to provide.
- Replace the illustrative portfolio concepts with real projects when available.

The contact form is currently a frontend demonstration. It validates the fields and displays a notice, but does not send or store submissions. Connect a form service or backend before relying on it for customer enquiries.

## 5. Deploy to Cloudflare Workers

The Worker deployment uses Wrangler to publish the Vite production build in `dist`.

1. Connect the GitHub repository to your Cloudflare Worker.
2. In the Worker build settings, set the root directory to `superminds-ai-website`.
3. Set the build command to `npm run build`.
4. Set the deploy command to `npm run deploy`.
5. Push changes to GitHub; Cloudflare will build and publish the site to the Worker URL.

The root directory matters because the app is inside the `superminds-ai-website` folder in this repository.

## 6. Alternative: Deploy with Cloudflare Pages

1. Create a GitHub account if you do not already have one.
2. Create a new repository, for example `superminds-ai-website`.
3. Upload the project files to the repository (do not upload `node_modules`).
4. Sign in to Cloudflare and open Workers & Pages.
5. Choose Create application → Pages → Connect to Git.
6. Select your GitHub repository.
7. Use these build settings:
   - Framework preset: Vite
   - Root directory: `superminds-ai-website`
   - Build command: `npm run build`
   - Build output directory: `dist`
8. Deploy. Cloudflare will provide a temporary `pages.dev` address.

## 7. Connect your GoDaddy domain

After deployment:

1. Open your Pages project → Custom domains.
2. Add `supermindsaisolutions.com`.
3. Follow the DNS instructions Cloudflare displays.
4. In GoDaddy → Domain → DNS, add or update only the records Cloudflare specifies.
5. Wait for DNS and SSL activation.

Do not delete existing DNS records until you have checked whether they are used for email or other services.

## Project structure

```text
superminds-ai-website/
├── index.html
├── package.json
├── README.md
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Notes

- No paid UI kit is required.
- The Google Fonts stylesheet requires an internet connection; the site falls back to system fonts.
- Hosting free-plan limits and provider setup requirements can change.
