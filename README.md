# Lalit Mahajan · React portfolio

A single-page React website with Three.js models, GSAP ScrollTrigger, and Vite. All fonts, artwork and project data are local. The site does not require a backend, credentials, a Git connection or analytics.

## Development

Use Node.js 22.12 or newer in the Node 22 line, or Node 24. From the extracted project folder run

```sh
npm ci
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Vercel can serve the project from this directory using the included Vite settings. The production output is in dist. For a separate single-file offline preview, run node portable.mjs after building. Open the resulting Lalit-Mahajan-Light.html in a browser with JavaScript enabled.

## Editing

- src/main.jsx holds navigation, identity, expertise, education, employment, achievements and contact details.
- src/Work.jsx renders the featured projects, custom illustrations and category filters. src/projects.js holds three résumé projects and fourteen additional public repositories with 2026 activity, including a separate label for the TermUI contribution.
- src/Stage.jsx handles the scroll position, motion preferences and interaction with the model. Click the robot to wave. The left and right arrows jump to the corresponding section. Pause freezes idle motion and changes the 3D scenes without rotation.
- src/scene.js creates the robot, keyboard, network, storage stack and transitional particles. The scene images in public are renders of the models used while loading or without WebGL 2. The fallback supports the same scene navigation.
- src/style.css defines the layout and responsive behavior. src/work.css styles the project illustrations.
- public/lalit.webp is the original color portrait. public/Lalit-Mahajan.pdf is the original résumé and includes a phone number. Replace the PDF before publication if you want the number kept private.
- The LeetCode data is a January 1, 2027 snapshot. When updating the counts, update the meter stops in style.css as well.

Inter and Three.js licenses are included in public. Social marks are from Simple Icons. Project illustrations represent features and are not screenshots of deployed products.
