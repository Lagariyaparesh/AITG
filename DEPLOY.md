# Deploy AITG on Render

This app is a single Node.js (Express) process. Use a **Web Service** on [Render](https://render.com).

## 1. Prerequisites

- Git repository (GitHub/GitLab/Bitbucket) with this project pushed.
- A **MongoDB** connection string (e.g. MongoDB Atlas).
- **Cloudinary** account (for image uploads) — API key, secret, cloud name.
- **Secret hygiene**: If `.env` was ever committed or shared, **rotate** Cloudinary keys, session `SECRET`, and any map tokens before going live. Add `.env` only locally; production uses Render environment variables.

## 2. Render: create Web Service

1. **New** → **Web Service** → connect your repository.
2. **Root directory** (if your app lives in a subfolder): set to `AITG` (or the folder that contains `app.js` and `package.json`).
3. **Build command**: `npm install`
4. **Start command**: `npm start`
5. **Instance type**: pick the free or paid tier you need.

## 3. Environment variables (Render → Environment)

Set at least:

| Key | Value |
|-----|--------|
| `NODE_ENV` | `production` |
| `MONGO_URL` | Your production MongoDB connection string |
| `SECRET` | Long random string (session signing) — **required** in production |
| `CLOUD_NAME` | Cloudinary cloud name |
| `CLOUD_API_KEY` | Cloudinary API key |
| `CLOUD_API_SECRET` | Cloudinary API secret |

Optional:

| Key | Value |
|-----|--------|
| `PORT` | Render usually sets this automatically; do not override unless you know you need to. |
| `CLOUDINARY_FOLDER` | e.g. `aitg_prod` (uploads go to this folder in Cloudinary) |
| `map_TOKEN` | If your app reads this for maps |

**Note:** The app fails fast on startup in production if `SECRET` is missing (see `app.js`).

## 4. MongoDB Atlas (typical)

- Whitelist **0.0.0.0/0** for testing, or use Atlas **Network Access** rules that allow Render’s outbound IPs (more restrictive setups may need Render **static outbound IP** on a paid plan).
- Use a user/password in the connection string with least privilege.

## 5. First deploy

After the first successful deploy, open the Render **URL** (e.g. `https://your-app.onrender.com`).

## 6. Post-deploy smoke test (checklist)

Use this list after every deploy or env change.

- [ ] **Home** loads (no 500 from DB).
- [ ] **Sign up / login** — session works (try refresh; stay logged in).
- [ ] **Explore places** — list loads; **add place** (as user) and **admin approval** if you use that flow.
- [ ] **Image upload** (place/blog/festival) — file reaches Cloudinary (check Cloudinary media library).
- [ ] **Packages** — list, detail, admin create/edit if applicable.
- [ ] **Static assets** — CSS/JS from `/public` load (no broken styling).

## 7. Troubleshooting

- **App crashes on boot with `SECRET` error** — set `SECRET` in Render.
- **Mongo connection errors** — check `MONGO_URL`, Atlas network access, and database user.
- **Sessions reset / login not sticking** — ensure `trust proxy` is on (already set for production in `app.js`) and cookies use `secure` behind HTTPS (already tied to `NODE_ENV=production`).
- **502 / timeout** — free tier may sleep; first request after idle can be slow. Upgrade or use a keep-alive ping if needed.

## 8. Local run (dev)

1. Copy `.env.example` to `.env` and fill in values.
2. From the folder that contains `app.js`: `npm install` then `npm run dev` or `npm start`.

For production-like local test (optional): set `NODE_ENV=production` and all required env vars, then `npm start`.
