# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Access control & deployment

The site is gated behind a password that is checked **server-side** by the Cloudflare Worker in `worker/`
(see `worker/index.ts`). Nothing — not even the JS bundle or images — is sent to a visitor until they pass
that check; the previous client-side-only password check was cosmetic and has been removed.

Two secrets are required, and must never be committed:

- `AUTH_PASSWORD_HASH` — the sha256 hex digest of the access password
- `SESSION_SECRET` — a random key used to sign session cookies

Generate and set them once per environment:

```sh
# password hash
node -e "console.log(require('crypto').createHash('sha256').update('<your password>').digest('hex'))"

# random signing key
openssl rand -hex 32

# push both to Cloudflare (prompts for the value, works on the free Workers plan)
npx wrangler secret put AUTH_PASSWORD_HASH
npx wrangler secret put SESSION_SECRET
```

For local development, copy `.dev.vars.example` to `.dev.vars` and fill in your own values —
`.dev.vars` is gitignored and read automatically by `vite dev` / `wrangler dev`.

Image galleries are generated from the `public/<Folder>` directories by `scripts/update-images.js`
into `src/data/personImages.generated.ts` (gitignored, regenerated on every `dev`/`build`) — add images
to a person's folder and they show up automatically, no manual list to maintain.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
