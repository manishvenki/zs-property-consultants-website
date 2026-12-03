# Official Logo Placement

Place the official **ZS Property Consultants** logo file in this folder (for example, `zs-logo.svg` or `zs-logo.png`).

Then open `src/data/siteConfig.ts` and update:

```ts
logo: {
  src: '/logos/zs-logo.svg',
  alt: 'ZS Property Consultants official logo',
}
```

Until `src` is set, the website automatically displays the temporary text-based brand placeholder.
