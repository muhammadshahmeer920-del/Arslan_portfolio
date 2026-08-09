# MA_Protfolio — Muhammad Arslan

Dual personal portfolio project.

## Quick start

```bash
cd /home/ubuntu/MA_Protfolio/portfolio_mechanical
npm install
npm run build    # generates engineering-images.json + production bundle
npm run dev      # http://localhost:5173
```

## Creative portfolio

```bash
cd /home/ubuntu/MA_Protfolio/portfolio_creative
npm install
npm run build
npm run dev
```

## EmailJS setup

1. Copy `portfolio_mechanical/.env.example` to `.env`.
2. Add your EmailJS `SERVICE_ID`, `TEMPLATE_ID`, and `PUBLIC_KEY`.
3. Make sure the EmailJS template has variables: `from_name`, `from_email`, `subject`, `message`, `to_email`.

If EmailJS credentials are not configured, the contact form falls back to a `mailto:` link.

## Assets

- Drop engineering photos into `portfolio_mechanical/public/assets/engineering-pics/`.
- Drop optional GLB/GLTF/OBJ models into `portfolio_mechanical/public/assets/models/`.
- Drop video files/thumbnails into `portfolio_creative/public/assets/`.

## Deploy to GitHub Pages

1. In your repo, go to **Settings → Pages**.
2. Under **Build and deployment**, select **Source: GitHub Actions**.
3. Push any change to `main`, and the workflow in `.github/workflows/deploy.yml` will build both portfolios and deploy them.

Live URLs after the first deployment:
- `https://<your-username>.github.io/Arslan_portfolio/portfolio_mechanical/`
- `https://<your-username>.github.io/Arslan_portfolio/portfolio_creative/`
