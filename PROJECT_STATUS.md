# Project status

## Objective
A cute, romantic, magical single-page Christmas surprise for someone special.

Scenes: 1) Welcome 2) Santa sleigh entrance 3) Santa peeking from behind a wall
4) Animated Christmas letter 5) Question with four answers 6) Four gifts, only one selectable
7) Final greeting.

Style: warm cream/ivory, deep red and burgundy, golden sparkles and soft glow, cute 3D
Santa-inspired look, elegant, mobile-first. Not a business landing page.

## Technology
HTML, CSS, vanilla JavaScript, Vite. No React, Next.js, TypeScript or unneeded libraries.
Deploy: GitHub + Vercel. Env var: VITE_GIRL_NAME (public).

## Structure
    index.html               scenes as <section data-scene="...">
    src/main.js              startup and wiring
    src/js/sceneManager.js   show(name), register(name, { onEnter, onExit })
    src/js/giftsScene.js, giftArt.js   gift choice, video, message
    src/js/santaScene.js         sleigh video, then peeking video, greeting, fallbacks
    src/js/letterScene.js        envelope and letter (animation is in letter.css)
    src/js/questionScene.js      question, answers, retry, celebration
    src/js/welcomeScene.js       welcome particles, button, leave transition (cleans up on exit)
    src/js/videoController.js, audioController.js, giftController.js, animations.js
    src/styles/main.css (shared), animations.css (snow), welcome.css, santa.css, letter.css, question.css, responsive.css
    public/assets/{videos,audio,images}/
    vite.config.js, package.json, package-lock.json, .env.example, .gitignore, README.md

## Completed
Phase 1: project foundation, scene manager, controller starters, temporary welcome screen
(arched window, star, snowfall, Start button), documentation. `npm run build` passes.
Video, audio and gift controllers are not yet connected or tested.

Phase 2: welcome screen (SVG snow globe, pine branches, glow, gold particles, snowfall,
personalised greeting, button with leave transition into the `santa-entrance` scene).
- Modified: index.html, src/main.js, src/js/animations.js, src/styles/main.css,
  animations.css, responsive.css, PROJECT_STATUS.md
- Added: src/js/welcomeScene.js, src/styles/welcome.css

## Testing done (Phase 2)
`npm run build` passes. Headless Chromium on the production build at 320x568, 390x844,
844x390, 768x1024, 1440x900: no horizontal scroll, no page errors, button visible. At 390x844
the button disabled on click and the scene switched. A custom VITE_GIRL_NAME displayed.
NOT tested: real iPhone/Android, Safari, Firefox, reduced motion, animation smoothness,
very long names. Web fonts did not load in the test environment (fallback font shown).

## Phase 3 (done)
Flow: welcome -> button -> `santa-sleigh.mp4` -> `santa-peeking.mp4` -> stays on last frame.
- Videos (unmodified, 720x1280, ~10 s, with audio): public/assets/videos/
- Scene `santa-entrance` uses one <video> for both clips (`stage[data-act]` = sleigh/peeking).
- "Ho Ho Ho!" bubble appears at GREETING_AT = 4.75 s in src/js/santaScene.js.
- Fallbacks: missing file, blocked or slow playback ("Tap to continue"), app switching.
- Added: src/js/santaScene.js, src/styles/santa.css, the two MP4s
- Modified: index.html, src/main.js, src/js/welcomeScene.js (onPress),
  src/js/videoController.js, README.md, PROJECT_STATUS.md

Tested in headless Chromium (production build): full sequence with the real MP4s, one play
each, no loop, greeting timing, double click, each video returning 404, layout at 320x568,
844x390, 768x1024, 1440x900. NOT tested: real iPhone/Android, Safari, Firefox, sound by ear,
the tap-to-continue path, app switching, reduced motion, slow networks.

## Known issues
- Greeting time was chosen from audio loudness, not by listening; adjust GREETING_AT if off.
- The source videos contain a small four-point sparkle mark at bottom right (left as is).
- There may be a short pause while the second video downloads.

## Phase 4 (done, awaiting approval)
Flow: welcome -> sleigh -> peeking -> `letter` scene -> `question` scene (stops here).

Scene transition
- `createSantaScene(el, { onFinished })`. When the peeking video ends, Santa glows and fades
  (1.3 s, `.stage.is-leaving`), then main.js calls `scenes.show('letter')`. The videos are
  unloaded on exit. If the peeking video file fails, an "Open Santa's letter" button appears.
- Letter: CSS-only timeline: envelope arrives, wax seal lifts, flap opens, paper rises, letter
  unfolds, message, then "Read My Question" at about 5 s. One click only, then `question`.

Question and answers
- "Who was your Santa when you were a little child?" A Parents, B Friends, C Others, D Teachers.
- Correct: Parents (`CORRECT` in questionScene.js). Options appear after 3.5 s (`REVEAL_MS`).
- Wrong: red, shake and "Oops!" message for 1.2 s with input locked, then reset; retry freely.
- Correct: all options disabled, gold highlight, sparkle burst, floating hearts, "That's
  right!" then "Mummy & Papa". Nothing advances automatically.
- Reduced motion: no envelope, shake or particles; the 3.5 s pause stays.

Files
- Added: src/js/letterScene.js, src/js/questionScene.js, src/styles/letter.css,
  src/styles/question.css
- Modified: index.html (two sections, Dancing Script font), src/main.js, src/js/santaScene.js,
  src/js/animations.js (`scatter`), src/styles/santa.css, README.md, PROJECT_STATUS.md

Testing (Phase 4)
- `npm run build` was NOT run successfully: Vite was not installed in the work environment and
  package installs were blocked. Run `npm install` then `npm run build` to confirm.
- Browser testing used headless Chrome on an esbuild bundle of the source (not a Vite build):
  full flow with both real videos, three wrong answers, correct answer, no console errors;
  both-videos-404 path at 320x568, 360x640, 568x320, 844x390, 768x1024, 1440x900, and reduced
  motion at 390x844. No horizontal scroll.
- NOT tested: real iPhone/Android, Safari, Firefox, sound, web fonts (fallbacks were shown),
  tap-to-continue path, app switching, animation smoothness.

Known issues
- The pink heart emoji (🩷) is recent; older phones may show an empty box.

## Phase 5 (done, awaiting approval)
Flow: ... question (correct) -> celebration (4 s) -> fade (0.9 s) -> `gifts` scene (stops here).

Behaviour
- Heading "Santa has something special for you!", hint, four SVG gift boxes (2x2; one row in
  short landscape).
- The first tap locks all four (`createGiftSelection` in giftController.js). The other three
  fade out, the chosen box moves to the centre, wiggles and glows, then the video plays once.
- When the video ends, its last frame stays and that gift's message fades in over the top, with
  hearts and sparkles. No back, reset or replay. Nothing advances.
- The choice is saved in localStorage (`christmas-surprise:gift`). After a reload the story
  replays up to the gifts scene, which then shows only the chosen box and its message (no
  video). TESTING: set REMEMBER_CHOICE = false in giftsScene.js, or clear site data.
  It is not tamper-proof (clearing data or another browser gives a new choice).
- Fallbacks: missing/broken video shows the box and message; blocked or slow playback offers
  one tap, then shows the message.
- Reduced motion: no movement, wiggle, hearts or sparkles; the video still plays.

Video: `public/assets/videos/christmas-gift-opening.mp4`, the user's original, unmodified
(720x1280, 24 fps, about 10 s, H.264 + AAC). All four gifts use this one video.

Messages (`MESSAGES` in giftsScene.js)
1. Keep smiling. Your smile makes everything brighter. ❤️
2. May your dreams find their way to you, one by one. ✨
3. You deserve all the happiness this little world can offer. 🩷
4. Never forget how special and wonderful you are. 🎀

Files
- Added: src/js/giftsScene.js, src/js/giftArt.js, src/styles/gifts.css, the gift MP4
- Modified: index.html, src/main.js, src/js/questionScene.js (`onCorrect`, leave fade),
  src/styles/question.css, README.md, PROJECT_STATUS.md

Testing (Phase 5)
- `npm run build` passes (also passed on the untouched Phase 4 code, which closes the
  Phase 4 "build not run" item).
- Browser: headless Chromium on the Vite production build. All four gifts selected separately,
  with extra clicks on the others: one video playback from 0 s, correct message, no page errors.
  Full flow with both Santa videos and a wrong answer, plus reload, for each gift; after the
  last style tweak this full run was repeated for gift 1, with gifts 2-4 skipping through the
  Santa videos by firing `ended`.
- Also tested (before the last message font-size tweak unless repeated above): 320x568,
  568x320, 844x390, 360x640, 768x1024, 1440x900; reduced motion; gift video 404; blocked
  playback (stubbed play()), both recovering and not.
- Not repeated: the Santa-video failure fallbacks (that code is unchanged).
- NOT tested: real iPhone/Android, Safari, Firefox, sound by ear, web fonts (blocked in the
  test environment), slow networks, app switching.

Known issues
- The video shows a plain ribbon box, whichever of the four patterned boxes was chosen.
- The video has a small four-point sparkle mark at bottom right (left as is).

## Phase 6 (done, awaiting approval)
Flow: gift message (8 s, longer if the app is in the background) -> gift scene glows away (1.4 s)
-> `final` scene.

Final scene
- `santa-sleigh.mp4` reused (same file), muted and looped, so the finale is silent. CSS night sky
  if it fails. Snow, twinkling stars, floating hearts.
- Line 1, then "Merry Christmas, [VITE_GIRL_NAME or Beautiful]!", then the "Welcome" button (~5 s).
- Reduced motion: still video frame, no snow, stars, hearts or text animation.

Reset ("Welcome", the only one): exits the final scene, stops music, clears the saved gift and the
in-memory choice (`gifts.reset()`), restores all four boxes, shows the welcome scene. No reload.
Other scenes reset themselves on exit/enter.

Files
- Added: src/js/finalScene.js, src/styles/final.css
- Modified: index.html, src/main.js, src/js/giftsScene.js, src/js/giftController.js,
  src/js/santaScene.js (clears the panel click handler), README.md, PROJECT_STATUS.md

Testing (Phase 6)
- `npm run build` passes.
- Headless Chromium on the Vite production build, 390x844: full journey for gifts 1-4 (video ends
  skipped by seeking), wrong then right answer, finale, reset, and a second journey after reset.
  After each reset: no video loaded, storage empty, finale effects removed. Remembered choice
  after reload reaches the finale.
- Finale layout at 320x568, 844x390, 768x1024, 1440x900 and reduced motion (scene shown
  directly): no scrolling, button visible.
- Only console errors: web fonts blocked by the test environment.
- By code inspection only: listener/timer cleanup, video failure fallback, background-tab wait.
- NOT tested: real iPhone/Android, Safari, Firefox, sound, long idle time, custom name in browser.

Known issues
- On phones the sleigh passes behind the message, dimmed by a shade so the text stays readable.
- The video loop restarts about every 10 s; a slight jump may be visible.

## Phase 7 (final QA and deployment preparation)
Phases 1-7 are complete. Not yet deployed: there is no live URL.

Changes
- Fixed: saved-choice / missing-video gift message was off-centre on wide screens (gifts.css).
- Added an empty favicon link to avoid a /favicon.ico 404 (index.html).
- .gitignore now ignores every .env.* file except .env.example.
- Updated .env.example, README.md, PROJECT_STATUS.md. Videos unchanged.

Testing
- `npm install` / `npm run build` could NOT run: the npm registry was unreachable from the QA
  environment. Phases 5 and 6 recorded passing Vite builds. Confirm with Vercel's build log.
- Browser tests used Chrome (headless) on an esbuild bundle of the source, not a Vite build.
  The name variable was injected by esbuild, so Vite's .env loading was checked by code only.
- Passed: full journeys with real videos (one in real time, later ones seeking to video ends),
  wrong answers and retry, gifts, finale, reset and repeat; listener count steady across five
  resets; all four gift messages; remembered choice after reload.
- Passed: layouts at 320x568, 360x800, 393x852, 844x390, 568x320, 768x1024, 1440x900 and
  reduced motion (390x844). Video 404 and blocked-playback fallbacks.
- Passed: default and long custom name. All three videos decode fully (H.264 + AAC, faststart).
- Only console error: Google Fonts unreachable (no network), so fallback fonts were used.
- NOT tested: real phones, Safari, Firefox, sound by ear, web fonts, slow networks, app
  switching, the Vercel deployment itself.

Video SHA-256 (same as the Phase 6 ZIP)
- santa-sleigh.mp4            9b5146446ab216fd5eeb78ba028eeb81ffffa1b5268fe62c996bc6b4d52d74ca
- santa-peeking.mp4           8308f2312eec6f87227f86194c97bdb06e837aef89b2a5c1b09715e360c127d7
- christmas-gift-opening.mp4  69fc5c9c194ad17bb33087a1285fc7fed4aaed1164903effb778ed92e47acd80

Structure, build, GitHub, Vercel and limitations: see README.md.

## Continuing from another Claude account
1. Upload the project zip (without node_modules).
2. Say: "Read PROJECT_STATUS.md, then do only Phase N. Do not remove or overwrite existing
   work. Update PROJECT_STATUS.md and stop for my approval."
3. After each phase, download the new zip.
