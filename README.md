# Skyost’s website

*Yet Another Developer* · [Visit skyost.eu](https://skyost.eu/)

I’m Hugo Delaunay. I publish software as Skyost, and
teach maths in my everyday life. This is the source of my portfolio, available in English and French.

[![The portfolio homepage](.github/assets/screenshot.webp)](https://skyost.eu/)

## In the portfolio

| Collection | What you’ll find |
| --- | --- |
| For the classroom | My teaching planner, [Café Latte](https://cafe-latte.fr/), and the lessons, activities and worked exercises I publish on [Mes cours de maths](https://mes-cours-de-maths.fr/). |
| Apps and games | Edit photos and vector artwork with [Focale](https://focale-editor.app/), sync two-factor codes with [Open Authenticator](https://openauthenticator.app/) or pass a phone around the table for a game of [Mobile Werewolf](https://werewolf.skyost.eu/). |
| Flutter libraries | Discover local network services with [Bonsoir](https://pub.dev/packages/bonsoir), ask for ratings with [Rate My App](https://pub.dev/packages/rate_my_app) or store secrets with [Simple Secure Storage](https://pub.dev/packages/simple_secure_storage). |

[Browse my other projects on GitHub](https://github.com/Skyost?tab=repositories)

## Run it locally

The site uses Nuxt 4, OpenVue, TypeScript and SCSS. Use Node.js 22.22.3 or later. The project pins its pnpm version in [package.json](package.json).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:3000](http://localhost:3000). To preview the static site as it will be published, run `pnpm generate` followed by `pnpm preview`. Both languages are generated into `.output/public/`.

Colors, spacing, type sizes and radii are defined in `app/assets/_tokens.scss`, breakpoints in `app/assets/_breakpoints.scss` and shared hover movements in `app/assets/_motion.scss`.

## Check a change

```sh
pnpm lint
pnpm typecheck
pnpm generate
pnpm exec playwright install chromium
pnpm test
```

Playwright runs against the generated site. It checks language selection, the narrow-screen catalogue and its filters, the portrait switch, the support dialog, the contact form retries, and that animations respect the reduced-motion setting. The form tests simulate reCAPTCHA and Formspree. On pushes to `main` or `master`, the [delivery workflow](.github/workflows/website.yml) runs the checks and deploys the generated site directly to GitHub Pages. Set the Pages publishing source to **GitHub Actions** in the repository settings.

## License

The website source code is available under the [MIT License](LICENSE). The bundled typefaces, [Young Serif](public/licenses/young-serif.txt) and [DM Sans](public/licenses/dm-sans.txt), are distributed under the SIL Open Font License.
