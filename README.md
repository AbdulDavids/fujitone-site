# FujiTone landing site

The landing page for FujiTone, an iPhone app for managing Fujifilm cameras. Built with Vite, React, Tailwind and shadcn/ui.

```sh
npm install
npm run dev
```

Pushing to `main` deploys the site to GitHub Pages (see `.github/workflows/deploy.yml`).

## Screenshots

`public/screens` holds the app screenshots. `public/framed` holds the same screenshots inside Apple's iPhone 18 Pro Max frame, made by `scripts/frame.py`. The frame comes from Apple's Design Resources (`Bezel-iPhone-18.dmg`) and isn't checked in:

```sh
python3 scripts/frame.py "<path to iPhone 18 Pro Max - Black - Portrait.png>"
```

The X100V photo in the hero is by Aps1729 on [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fujifilm-X-100V.jpg) (CC0).
