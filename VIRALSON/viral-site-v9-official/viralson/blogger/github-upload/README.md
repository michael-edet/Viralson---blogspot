# Files for GitHub

Upload the folders `css` and `js` to a **public** GitHub repository (guide: README-BLOGGER-THEME.md, steps 4-5).

```
css/viralson-theme.css     design + icons + page styles
js/theme-init.js           automatic day / night theme (loaded in <head>)
js/viralson-main.js        menu, search, sliders, popup, Mailchimp, compose mail ... (loaded at the end)
```

Then create a release tag (for example `v1.0.0`) and link the files through jsDelivr:
`https://cdn.jsdelivr.net/gh/YOUR-GITHUB-USERNAME/YOUR-REPO@v1.0.0/css/viralson-theme.css`

Never put passwords or private keys in these files: the repository is public.
