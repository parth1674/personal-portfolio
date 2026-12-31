# Parth Verma — Portfolio

A static React and Vite portfolio with animated pages, a sidebar, saved themes, project links, skill meters and credentials.

## Run locally

Use Node.js 20.19+ or 22.12+ and npm.

```powershell
cd "C:\Users\parth\Downloads\parth-portfolio v3"
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` and `npm run preview` to check the production build.

## GitHub Pages

The included `.github/workflows/deploy-pages.yml` builds and deploys the site when changes are pushed to `main`. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source. The workflow can also be run manually from **Actions**.

For a repository named `personal-portfolio` under `parth1674`, the project site URL is normally `https://parth1674.github.io/personal-portfolio/`. Use the URL shown in Settings → Pages after deployment. GitHub Free supports Pages for public repositories.

Vite uses relative asset paths so the same build works under a repository subdirectory. The navigation uses URL hashes.

## Other hosting

Netlify and Vercel can also use `npm run build` with `dist` as the output directory. The portfolio itself needs no server or database.

## Contact and CV

The contact form sends to Web3Forms when a valid access key is configured. It shows success only after the service accepts the submission. Without a key, the form clearly offers an email draft instead.

Create and verify a Web3Forms form at https://web3forms.com/ using the desired recipient address. In GitHub, add the repository Actions variable `WEB3FORMS_ACCESS_KEY` under **Settings → Secrets and variables → Actions → Variables**, then rerun the deployment workflow. The access key is designed to be public in the browser bundle. For local testing, put `VITE_WEB3FORMS_ACCESS_KEY=your-key` in `.env.local` and restart Vite. Web3Forms processes submitted contact details and delivers them by email.

The downloadable CV is `public/Parth-Verma-CV.pdf`. It becomes publicly accessible when the site is deployed. Replace that file to update the download.

## Edit content

- Project details, links, credentials and skill levels live in `src/portfolioData.js`.
- Page content and navigation live in `src/App.jsx`.
- Project illustrations and dialogs live in `src/PortfolioElements.jsx`.
- Styles live in `src/styles.css` and `src/enhancements.css`.

Skill percentages are approximate self-assessments. Adjust them to reflect your experience.
