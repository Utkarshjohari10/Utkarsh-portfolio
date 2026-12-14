# Utkarsh Johari | .NET & Angular Developer

Hi! I'm Utkarsh, a Full Stack Developer with around 2.7 years of experience working with Angular, C#, and .NET.

I built this portfolio to showcase my skills, projects, and experience as a developer. It is designed with a dark theme and a responsive layout that works across different screen sizes.

## About the Project

This portfolio is built using Angular and focuses on presenting my work and technical background in one place.

Some of the main sections include:

- **About Me** – A little about my background and experience.
- **Skills** – Technologies and tools I work with.
- **Projects** – A collection of projects I've worked on.
- **Work Process** – How I approach development tasks.
- **Contact** – Ways to get in touch with me.

## Tech Stack

- Angular
- TypeScript
- HTML5
- CSS3
- JavaScript
- C#
- .NET
- REST APIs
- SQL

## Project Structure

I have kept the Angular code organized into separate standalone components to make it easier to maintain and update.

```text
src/
 └── app/
     ├── app.component.ts
     └── components/
         ├── site-header/
         ├── hero/
         ├── about/
         ├── skills/
         ├── projects/
         ├── work-process/
         ├── contact/
         └── site-footer/
```

The `AppComponent` brings all the sections together, while each component handles its own content and layout.

The global styles are maintained separately in `src/styles.css`.

## Run the Project Locally

If you want to run the portfolio on your machine:

1. Clone the repository.

```bash
git clone https://github.com/Utkarshjohari10/Utkarsh-portfolio
```

2. Open the project folder.

```bash
cd Utkarsh-portfolio
```

3. Install the dependencies.

```bash
npm install
```

4. Start the Angular development server.

```bash
npm start
```

5. Open `http://localhost:4200` in your browser.

## Build

To create a production build, run:

```bash
npm run build
```

The generated files will be available in the `dist/` folder.

## Deployment

I use GitHub Pages to host my portfolio.

To publish it:

1. Push the latest changes to GitHub.
2. Open the repository's **Settings**.
3. Go to **Pages**.
4. Select **GitHub Actions** as the build and deployment source.
5. Run the deployment workflow and wait for it to complete.

Once deployed, the portfolio will be accessible through its GitHub Pages URL.

---

Thanks for checking out my portfolio!

If you have any feedback, suggestions, or opportunities to work together, feel free to connect with me.
