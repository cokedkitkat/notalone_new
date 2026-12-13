# NOT ALONE

A Next.js landing page for NOT ALONE, a place for AI companions, games, and community.

## Local development

```bash
npm ci
npm run dev
```

Then open http://localhost:3000.

## Quality checks

```bash
npm run lint
npm run build
```

The GitHub Actions workflow runs both checks for pushes and pull requests.

## What this is

The marketing and landing page for NOT ALONE. The full app (accounts, chat, community) is a separate site: https://notalone-community.vercel.app/. The chess and Tic Tac Toe boards on the home page are playable here as a taster. The sample conversations and community posts are written examples.

## Where to change things

- `app/lib/site.ts`: the address the "Chat with ..." buttons open.
- `app/components/companion/data.ts`: the six companions (names, colours, example lines).

See the in-site Privacy Notice, Terms of Use, and Safety & Product Status pages before publishing a production service.
