# Imagine TT

A static website for the independent mobile game studio Imagine TT. The production domain is `https://imaginett.dev`. The site uses plain HTML, CSS and JavaScript and serves its assets locally.

## Project structure

| Path | Contents |
| --- | --- |
| `index.html` | Studio homepage and featured games |
| `games/index.html` | Games catalogue |
| `games/gale-harbour/index.html` | Gale Harbour promotional page and gallery |
| `games/gale-harbour/privacy/index.html` | Privacy policy draft |
| `support/index.html` | Player support and bug reporting |
| `404.html` | GitHub Pages error document |
| `assets/css/site.css` and `assets/js/site.js` | Shared styles, mobile navigation and footer year |
| `assets/brand/` and `assets/games/` | Studio and game artwork, social previews and icons |
| `CNAME`, `.nojekyll`, `robots.txt` and `sitemap.xml` | Hosting and crawler configuration |

## Run locally

From the project root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8000/` and open `/404.html` directly to preview the error design. GitHub Pages automatically serves that file for unknown URLs. The Python server uses its own default error page. Root-relative links assume the site is served at the root of a domain.

## Enable GitHub Pages

1. Once the publication checklist is complete, add these files to the root of your chosen GitHub repository branch. In **Settings → Pages**, select **Deploy from a branch** and choose that branch and **/ (root)**. [Configuring the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Verify domain ownership in your GitHub account or organisation’s Pages settings using the TXT record GitHub provides. Set **Custom domain** in the repository to `imaginett.dev`. Keep `CNAME` in the publishing branch. [Verifying your custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages)
3. Point the apex domain to GitHub Pages with the four GitHub Pages A records from the documentation. You may also set up the recommended `www` alias using a CNAME record pointing to your GitHub account or organisation’s default `github.io` hostname. [Managing custom domains and DNS](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
4. After DNS resolves and GitHub provisions the certificate, enable **Enforce HTTPS**. Check the production routes directly and request an unknown nested URL to verify the custom page and HTTP 404 status. [Securing GitHub Pages with HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Add a game

1. Create `games/<slug>/index.html` from the Gale Harbour page. Update its title, description, canonical URL and Open Graph metadata. Keep the shared header, footer, stylesheet and script.
2. Add game-specific media to `assets/games/<slug>/`. For each real screenshot, replace the placeholder `div.shot` with an image using its original width and height, descriptive alternative text and `loading="lazy"`.
3. Add a `game-card` article to the catalogue’s existing `game-grid`. The grid automatically switches from the one-title layout to multiple columns when width allows. Add a card to the homepage if the title is featured.
4. Add the new public URL to `sitemap.xml` and link to confirmed support, privacy and store destinations as applicable.

## Before publication

- Replace the labelled screenshot placeholders with approved Gale Harbour gameplay captures. The studio and game logo SVGs are copies of the originals from the adjacent game's `web/` directory. The chart behind Gale Harbour’s logo is a decorative illustration.
- Configure and test the provisional mailbox `support@imaginett.dev`, including inbound mail and replies. Confirm it can handle privacy enquiries.
- Check the privacy draft against the production app, platform backup behaviour, support handling, and all SDKs included at release. Confirm the developer’s legal details, collection and use, retention and deletion, children’s privacy, third-party services, update process and effective date. Publish the approved text, remove its `noindex` tag and add the privacy URL to `sitemap.xml`. The draft route is currently accessible directly.
- Keep the Google Play status as coming soon until a genuine listing URL is available. Update release copy and add the store link when the listing is ready.
