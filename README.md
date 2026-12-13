# NOT ALONE

A Next.js product-preview site for AI-powered companionship, games, and community connection.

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

## Product status

This repository contains a presentation site. The chess and Tic Tac Toe boards on the home page are playable (they run in the browser). The chat conversations and community posts are written examples. It does not implement authentication, live AI chat, voice features, community moderation, or end-to-end encryption. Do not use the preview for sensitive information.

## Where to change things

- `app/lib/site.ts`: the address the "Chat with ..." buttons open.
- `app/components/companion/data.ts`: the six companions (names, colours, example lines).

See the in-site Privacy Notice, Terms of Use, and Safety & Product Status pages before publishing a production service.
