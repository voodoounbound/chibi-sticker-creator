# Chibi Sticker Creator

A static GitHub Pages prompt builder for Discord server members to create chibi character sticker prompts.

## What it does

- Lets members choose character traits
- Supports typed inputs with suggestions
- Lets members upload an optional PNG, JPG, or WebP reference image
- Shows a local reference image preview in the browser
- Adds reference-image guidance to the generated prompt
- Creates a live image-generation prompt
- Requires prompt approval before copying
- Saves a local browser profile, excluding uploaded reference images
- Downloads prompt as `.txt`

## Important reference-image note

Reference images are previewed locally in the member's browser. They are not uploaded, stored, or sent anywhere by this GitHub Pages version.

When using an image generator, the member should copy the approved prompt and upload the same reference image directly into the image tool.

## What it does not do yet

This static GitHub Pages version does not generate AI images directly. Image generation requires a secure backend so API keys are not exposed in browser JavaScript.

## GitHub Pages setup

1. Upload these files to your repository:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
2. Go to repository **Settings**.
3. Open **Pages**.
4. Under **Build and deployment**, set source to **Deploy from a branch**.
5. Select branch: `main`.
6. Select folder: `/root`.
7. Save.
8. Wait for GitHub to publish the site.

## Future upgrade ideas

- Add a secure backend for real image generation
- Send approved prompt + reference image to the backend
- Add Discord login
- Add Discord bot gallery posting
- Add moderation/cooldowns
- Add admin-only style presets
