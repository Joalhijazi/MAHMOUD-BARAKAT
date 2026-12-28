# Mahmoud Barakat landing page

Responsive Arabic RTL landing page built with plain HTML, CSS, JavaScript, and locally authored SVG branding. The financial chart, tutorial thumbnails, backgrounds, and profile artwork are generated with CSS/SVG; no stock imagery or third-party UI libraries are required.

## Configure the links and figures

Edit `js/site-config.js`:

- Set `AGENCY_REGISTRATION_URL` to the official IB/agency registration URL. Every registration CTA reads this one value.
- Set `WHATSAPP_SUPPORT_URL`, `TELEGRAM_CONTACT_URL`, and `INSTAGRAM_URL` to the support number and social profiles. The defaults currently open each platform's general page.
- Replace `VIDEO_01_URL` through `VIDEO_04_URL` with the tutorial URLs. MP4/WebM/Ogg files use the native video player; other URLs open in the embedded player.
- Update the `STATS` values if the academy figures change.

The portrait treatment is an original monogram placeholder in `index.html` and can be replaced with a portrait later.

## Run locally

From this folder, run `python -m http.server 8000` and open `http://localhost:8000`.
