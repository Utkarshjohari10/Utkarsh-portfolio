# Utkarsh Johari — .NET & Angular Full Stack Developer Portfolio

A responsive, dark-themed Angular portfolio for a .NET & Angular Full Stack Developer with approximately 2.7 years of professional experience. It highlights Angular/TypeScript frontend work, C#/.NET backend development, REST APIs and SQL.

## Before publishing

Update these placeholders in `src/app/app.component.ts`:
- `YOUR_EMAIL@example.com`
- `YOUR-GITHUB-USERNAME`
- `YOUR-LINKEDIN-USERNAME`

Review the project cards. They are clearly marked as concept projects; build them and replace the sample descriptions with your own completed work, screenshots, repository links and truthful implementation details before presenting them as delivered client work. Also update the professional summary and skills to reflect the tools and responsibilities you have actually used.

## Run locally

Install Node.js (use an active LTS release), then:

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Build

```bash
npm run build
```

## Publish on GitHub Pages

1. Create a **public** GitHub repository named `utkarsh-angular-portfolio` (or another name you prefer).
2. In this folder, run:

```bash
git init
git add .
git commit -m "Initial Angular portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/utkarsh-angular-portfolio.git
git push -u origin main
```

3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. Open the **Actions** tab and wait for “Deploy full-stack developer portfolio to GitHub Pages” to finish successfully.
6. Your site will be available at `https://YOUR-GITHUB-USERNAME.github.io/utkarsh-angular-portfolio/`.

Every push to `main` will trigger another deployment.


## Angular component structure

The page is split into focused standalone components. `AppComponent` is the main shell and composes each child component in page order.

```text
src/app/
  app.component.ts                 # Main component / page composition
  components/
    site-header/site-header.component.ts + .html
    hero/hero.component.ts + .html
    about/about.component.ts + .html
    skills/skills.component.ts + .html
    projects/projects.component.ts + .html
    work-process/work-process.component.ts + .html
    contact/contact.component.ts + .html
    site-footer/site-footer.component.ts + .html
```

Global responsive styling remains in `src/styles.css`.

Run locally:

```bash
npm install
npm start
```

Then open http://localhost:4200.
