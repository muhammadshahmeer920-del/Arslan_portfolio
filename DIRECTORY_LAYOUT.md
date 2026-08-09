# MA_Protfolio — Dual Portfolio Directory Layout

```
MA_Protfolio/
├── DIRECTORY_LAYOUT.md                         # this file
├── README.md                                   # setup + run instructions
├── Muhammad_Arslan_Professional_SolidWorks_Portfolio.pdf   # client CAD PDF reference
├── portfolio_mechanical/                       # (1) Mechanical / CAD 3D portfolio
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── .env.example
│   ├── public/
│   │   ├── assets/
│   │   │   ├── engineering-pics/               # local photos consumed by ImageGallery
│   │   │   ├── models/                         # optional GLB/GLTF/OBJ CAD assets
│   │   │   └── cad-portfolio/
│   │   │       └── Muhammad_Arslan_Professional_SolidWorks_Portfolio.pdf
│   │   └── engineering-images.json             # auto-generated image manifest
│   ├── scripts/
│   │   └── generate-image-manifest.js          # scans /public/assets/engineering-pics/
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       └── components/
│           ├── HeroCanvas.jsx                  # R3F light-mode 3D hero canvas
│           ├── ModelViewer.jsx                 # GLB/GLTF/OBJ viewer (reusable)
│           ├── ImageGallery.jsx                # local image gallery
│           └── ContactSection.jsx              # contact form + email dispatch
└── portfolio_creative/                         # (2) Video editing / creative media portfolio
    ├── package.json
    ├── vite.config.js
    ├── index.html
    ├── .env.example
    ├── public/
    │   └── assets/
    │       ├── showreel/
    │       ├── projects/                       # 4K, reels, motion-graphics files
    │       └── thumbnails/
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        └── components/
            ├── ShowreelHero.jsx
            ├── VideoDrawer.jsx
            ├── MediaGallery.jsx
            └── ContactCreative.jsx
```

## Notes

- **Mechanical assets** drop into `portfolio_mechanical/public/assets/engineering-pics/` and `public/assets/models/`. The prebuild step creates `engineering-images.json` so the gallery is hydrated at runtime with a static-friendly manifest.
- **Creative assets** drop into `portfolio_creative/public/assets/{showreel,projects,thumbnails}/`.
- Both apps are independent Vite + React projects; run each from its own directory.
