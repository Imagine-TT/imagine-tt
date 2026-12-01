# Imagine TT

A static website for the independent mobile game studio Imagine TT. The production URL is `https://marioman1980.github.io/imagine-tt/`. The site uses plain HTML, CSS and JavaScript and serves its assets locally.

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
| `.nojekyll`, `robots.txt` and `sitemap.xml` | Hosting and crawler configuration |

## Run locally

From the project root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit `http://127.0.0.1:8000/`. The regular pages use relative links and work at both the local root and the GitHub Pages project path. GitHub Pages serves the custom 404 for unknown URLs. Its links and assets use the fixed `/imagine-tt/` prefix so they resolve at any URL depth.

## Enable GitHub Pages

1. Add these files to the root of the publishing branch in the `marioman1980/imagine-tt` repository. In **Settings → Pages**, select **Deploy from a branch**, then the branch and **/ (root)**. [Configuring the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
2. Leave **Custom domain** blank for the default GitHub Pages URL. If a custom domain was previously configured in the repository settings, remove it there.
3. Once GitHub completes the deployment, open `https://marioman1980.github.io/imagine-tt/` and check the page routes. Request an unknown nested URL under `/imagine-tt/` to verify the custom error page and HTTP 404 status. Submit `https://marioman1980.github.io/imagine-tt/sitemap.xml` directly to search engines if needed, since crawler discovery of `robots.txt` starts at the host root.

## Add a game

1. Create `games/<slug>/index.html` from the Gale Harbour page. Update its title, description, canonical URL and Open Graph metadata. Keep the shared header, footer, stylesheet and script. Adjust relative links if the new page is at a different depth.
2. Add game-specific media to `assets/games/<slug>/`. For each real screenshot, replace the placeholder `div.shot` with an image using its original width and height, descriptive alternative text and `loading="lazy"`.
3. Add a `game-card` article to the catalogue’s existing `game-grid`. The grid automatically switches from the one-title layout to multiple columns when width allows. Add a card to the homepage if the title is featured.
4. Add the new public URL to `sitemap.xml` and link to confirmed support, privacy and store destinations as applicable.

## Before publication

- Replace the labelled screenshot placeholders with approved Gale Harbour gameplay captures. The studio and game logo SVGs are copies of the originals from the adjacent game's `web/` directory. The chart behind Gale Harbour’s logo is a decorative illustration.
- Test the support and privacy contact address `imaginett.support@gmail.com`, including inbound mail and replies.
- Check the privacy draft against the production app, platform backup behaviour, support handling, and all SDKs included at release. Confirm the developer’s legal details, collection and use, retention and deletion, children’s privacy, third-party services, update process and effective date. Publish the approved text, remove its `noindex` tag and add the privacy URL to `sitemap.xml`. The draft route is currently accessible directly.
- Keep the Google Play status as coming soon until a genuine listing URL is available. Update release copy and add the store link when the listing is ready.
