# connectstrata.com

Static site for [connectstrata.com](https://connectstrata.com), served by GitHub Pages from the root of `main`. No build step.

The custom domain is set in the repo's Pages settings (Settings → Pages → Custom domain), which commits a `CNAME` file.

- `index.html`: acquisition notice
- `privacy-policy/`, `terms-of-service/`, `benchmark/`
- `assets/`: shared CSS, logos, favicons, OG image

Preview locally:

```bash
python3 -m http.server 8000
```
