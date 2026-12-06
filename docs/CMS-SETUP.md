# Setting up the CMS login (one time, about 15 minutes)

The CMS lives at `/admin/` on your site. It saves your edits as commits to this GitHub repo, which redeploys the site.
GitHub needs a small login helper (a Cloudflare Worker) to let you sign in. You set it up once.

You'll need: your GitHub account and your Cloudflare account (both already created).

## 1. Deploy the login helper to Cloudflare

1. Open https://github.com/sveltia/sveltia-cms-auth and click **Deploy to Cloudflare Workers** in its README
   (or clone it and run `wrangler deploy`).
2. Follow the prompts and deploy. When it finishes, copy the Worker URL. It looks like
   `https://sveltia-cms-auth.YOUR-SUBDOMAIN.workers.dev`. The URL is not secret.

## 2. Register a GitHub OAuth app

1. Go to https://github.com/settings/applications/new
2. Fill in:
   - **Application name:** `Jesse Rowe CMS` (anything works)
   - **Homepage URL:** `https://kidnapstyles.github.io/jesse-rowe-85/`
   - **Authorization callback URL:** your Worker URL plus `/callback`, for example
     `https://sveltia-cms-auth.YOUR-SUBDOMAIN.workers.dev/callback`
3. Click **Register application**, then **Generate a new client secret**.
4. Keep the **Client ID** and **Client secret** handy for the next step.
   Never paste the client secret into chat, email, or a repo file.

## 3. Give the Worker its settings

In the Cloudflare dashboard, open the Worker, then **Settings > Variables and Secrets**, and add:

| Name | Value | Type |
|---|---|---|
| `GITHUB_CLIENT_ID` | the Client ID from step 2 | Text |
| `GITHUB_CLIENT_SECRET` | the Client secret from step 2 | **Secret** |
| `ALLOWED_DOMAINS` | `kidnapstyles.github.io` | Text |

Save and deploy. `ALLOWED_DOMAINS` makes sure only your site can use the helper.

## 4. Point the CMS at the Worker

Edit `public/admin/config.yml` and replace the placeholder:

```yaml
backend:
  base_url: https://sveltia-cms-auth.YOUR-SUBDOMAIN.workers.dev
```

Commit the change. (Or send the Worker URL to Claude and it will do this for you.)

## 5. Sign in

After the site redeploys (about 4 minutes), open `https://kidnapstyles.github.io/jesse-rowe-85/admin/`
and choose **Sign in with GitHub**. You'll see Blog posts, Videos, Current projects, Pages and Site settings.
Saving an entry commits to `main`; the site updates a few minutes later.

## When you get your own domain

1. In the repo, go to Settings > Secrets and variables > Actions > Variables and add `SITE=https://yourdomain.com` and `BASE=/`.
2. Add your domain to the Worker's `ALLOWED_DOMAINS` (comma separated, for example `kidnapstyles.github.io,yourdomain.com`).
3. Update `site_url` and `display_url` in `public/admin/config.yml`.
4. The OAuth app's callback URL does not change.

## Notes

- Uploaded images go to `src/assets/uploads/` and are optimized automatically.
- Photos and thumbnails need a short text description (for screen readers and search). The CMS marks which fields.
- A post marked **Draft** is hidden from the site.
- Only people with write access to the repo can sign in.
