# Biffanca Allya Kenedy · Portfolio

A static React and TypeScript portfolio with Tailwind CSS, locally bundled Poppins fonts, and icons from Lucide. Vite builds real HTML pages for the homepage and every case study. Each case study has its own URL and can be opened directly or refreshed on GitHub Pages.

## Open it locally

Install Node.js 24 LTS, which includes npm. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Open the local address printed in the terminal. Vite normally uses http://127.0.0.1:5173/. Save a change to see it in the browser. Press Ctrl+C in the terminal to stop the server.

## Update your portfolio

| To change | Edit |
| --- | --- |
| Name, headline, introduction, About, or achievement highlights | `src/data/profile.ts` |
| Roles, role dates, and responsibilities | `src/data/experience.ts` |
| Projects, tools, case study sections, and supporting PDFs | `src/data/projects.ts` |
| Skill groups, education, and certifications | `src/data/profile.ts` |
| LinkedIn, GitHub, or approved public email | `src/data/profile.ts` |
| Color, spacing, and typography | `src/styles.css` |

To add a project, copy an entry in the projects file and give it a unique slug using lowercase letters and hyphens. Choose an existing icon key and add the title, project type, category, description, tools, and case study sections. Filters and sitemap entries come from this file. For an approved screenshot, add an optimized WebP in `public/projects/` and give the entry its site path (starting with `/projects/`), actual width and height, caption, and meaningful alt text. The NYC Taxi feature card uses `public/projects/taxi-cover.webp` as its preview. Other cards use typographic covers. Add direct public PDF links to the decks list with descriptive labels ending in (PDF). Leave that field empty when a PDF is unavailable.

To enable the public resume, put the approved PDF in `public/documents/resume.pdf` and set `profile.resume` to `'/documents/resume.pdf'`. Replace the file to update it. To remove the feature, clear that field and remove the PDF from the public assets. Set `profile.email` only when an address is approved for publication. Source documents and private review materials belong outside this folder.

## Build and review

```bash
npm run typecheck
npm run build
npm run preview
```

Open the address printed by the preview server, normally http://127.0.0.1:4173/. The generated site is in `dist/`. Test a direct link such as `/projects/nyc-taxi-elt/` by opening it in a fresh tab and refreshing. Update the social preview in `public/images/social-preview.png` if the name or headline changes.

## Publish after approval

1. Confirm the repository name is available on the GitHub account. If the target already exists, first review its contents and obtain approval for any change.
2. After publication is approved, create the public `Biffancakennedy/biffancakennedy.github.io` repository if needed. Commit the publishable project files and push them to `main`. Leave out `node_modules/`, `dist/`, private source files, and the review folder.
3. In repository **Settings → Pages**, choose **GitHub Actions** as the source.
4. From **Actions → Deploy portfolio to GitHub Pages**, choose **Run workflow** on `main`. The workflow is manually triggered so each publication is intentional.
5. After the run completes, open https://biffancakennedy.github.io/ and check the homepage, a direct case study link, and the sitemap. Use the same workflow to publish future approved changes.

The build uses Vite’s root base path for a GitHub user site. The workflow compiles the project and uploads only `dist/`. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Vite static deployment documentation](https://vite.dev/guide/static-deploy.html)
