# Christmas Surprise

A single-page, mobile-first Christmas experience (HTML, CSS, vanilla JavaScript, Vite).

Welcome → Santa's sleigh → peeking Santa → animated letter → question (Parents is correct,
others can be retried) → four gifts (one choice) → gift video and message → finale.
The finale's **Welcome ❤️** button is the only reset.

## Project structure
    index.html               all scenes
    src/main.js              startup, name, scene wiring
    src/js/                  one file per scene, plus scene manager and controllers
    src/styles/              one stylesheet per scene, plus shared styles
    public/assets/videos/    santa-sleigh.mp4, santa-peeking.mp4, christmas-gift-opening.mp4
    vite.config.js, package.json, package-lock.json
    .env.example, .gitignore, README.md, PROJECT_STATUS.md

## Local development
Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev       # open the printed address, usually http://localhost:5173
    npm run build     # production files go to dist/
    npm run preview   # check the production build

## Recipient name
Copy `.env.example` to `.env.local`, set `VITE_GIRL_NAME`, and restart `npm run dev`.
Without it the name is "Beautiful". The value is built into the site, so after changing it you
must rebuild (on Vercel: redeploy). Do not commit `.env` or `.env.local`.

## Upload to GitHub
Create a new **empty, private** repository on github.com (no README or .gitignore), then run
this inside the unzipped project folder:

    git init
    git add .
    git commit -m "Christmas surprise"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
    git push -u origin main

Without the command line, use GitHub Desktop (add the folder, create a repository, publish as
private). If you upload through the website, check that `.gitignore` and `.env.example` went
up (hidden files are easy to miss), that the folders kept their structure, and that
`node_modules`, `dist` and `.env.local` did not.

## Deploy on Vercel
1. At vercel.com, sign in with GitHub, choose **Add New → Project** and import the repository.
2. Check: Framework Preset **Vite**, Build Command **npm run build**, Output Directory **dist**.
3. Under **Environment Variables** add `VITE_GIRL_NAME` with the real name.
4. Click **Deploy**. If it fails, open the build log and read the first error.
5. Open the address Vercel shows, on your phone, with sound on, and go through every scene.

## Check the live site
- The name is right on the first and last screens.
- All three videos play; Santa's sound is audible (the finale is silent on purpose).
- Wrong answers can be retried; only one gift can be picked; **Welcome ❤️** restarts.
- Fonts look handwritten/decorative, not plain.

Your own test picks are stored only in your browser. They do not affect her phone. To get a
fresh pick on your device, finish the story and press **Welcome ❤️**.

## Making changes later
Edit, commit and push to `main`; Vercel redeploys automatically. After changing only an
environment variable, go to **Deployments → ⋯ → Redeploy**.

## Editing content
- Gift messages: `MESSAGES` in `src/js/giftsScene.js` (`READ_MS` sets the pause before the finale).
- Question timing and answer: constants in `src/js/questionScene.js`.
- Keep `REMEMBER_CHOICE = true` when sharing.

## Known limitations
- Not yet tested on real iPhone or Android devices, Safari or Firefox.
- The one-gift rule is stored in the browser; clearing site data or using another browser resets it.
- Videos and the name are publicly reachable by anyone who has the site address.
- Very long names add a slight scroll on the smallest (320 px wide) screens.
- On very short landscape screens, "Ho Ho Ho!" wraps to two lines. Portrait looks best.
- The finale sleigh passes behind the message, and its 10-second loop may show a small jump.
- All four gifts play the same opening video (a plain ribbon box).
- The source videos have a small sparkle mark at the bottom right.
- The 🩷 emoji may show as an empty box on older phones.
