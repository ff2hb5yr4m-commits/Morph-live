# MORPH website

The site at https://morph-live.com. Plain HTML, CSS and JavaScript, with no build step.

- `site/index.html`: all the pages (home, story, booking, mentoring, questionnaire)
- `site/style.css`: the design
- `site/app.js`: menu, forms, hero video and YouTube player
- `site/i18n.js`: English and German texts, next to the Hebrew they replace. Change a Hebrew text in the page and update it there too
- `site/questions.js`: the questionnaire. Its questions and ids must match the Google Form that receives the answers
- `site/media/`: hero videos (`intro.mp4` plays once, then `loop-d.mp4` on computers or `loop-m.mp4` on phones)
- `site/img/`: logos, photos and the icons of the links menu
- `site/_headers`: keeps the site out of search engines for now. Remove the `X-Robots-Tag` line at launch
- `wrangler.jsonc`: Cloudflare settings (project `morph-live`)

Every push to `main` is published by Cloudflare automatically. To publish by hand (Node.js 22 or newer): `npx wrangler deploy`
