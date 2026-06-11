# Shilpa Kankaria — UX Portfolio

Personal portfolio of Shilpa Kankaria, UX & Interaction Designer.
Hand-coded static site (HTML/CSS/JS, no frameworks, no build step) hosted on GitHub Pages.

## Structure

```
index.html          Homepage (hero, work, about, art, contact)
work/               Case studies: finquest, glasgo, haus
assets/css/         Single stylesheet
assets/js/          Interactions (scroll reveals, nav, marquees)
assets/img/         All images (optimised webp/avif/png/jpg)
404.html            Not-found page
```

## Local development

Any static server works:

```sh
python3 -m http.server 4173
```

## Deploying changes

Edit the HTML/CSS, commit, and push to `main` — GitHub Pages redeploys automatically.

## Custom domain

To serve at shilpakankaria.com: add a `CNAME` file containing the domain,
then point the domain's DNS at GitHub Pages (CNAME record → `<username>.github.io`).
