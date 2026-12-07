# UM-SEM website

Official website of UM-SEM, the Universiti Malaya Shell Eco-marathon Team.

This is a static site: one `index.html` plus images in `img/`. There's no build step.

## Run it locally

Open `index.html` in a browser.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other** and leave the build command and output directory empty.
4. Click **Deploy**. Every push to the main branch redeploys the site.

## Editing

- **Sponsors:** add the logo to `img/` and add a line to the `sponsors` list near the bottom of `index.html`.
- **Team:** edit the `groups` list in `index.html`.
- **Timeline:** each step in the "Road to 2027" section has a `data-end` date. The "We are here" marker moves when that date passes.
- **Photos:** keep images under about 300 KB each (around 1500 px on the long side) so the page loads fast.
