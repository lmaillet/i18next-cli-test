# Test i18next-cli

```bash
pnpm i
pnpm extract-i18n
```

Working config

```json
{
  "extract": {
    "input": [
      "**/*.{ts,tsx}",
    ],
  },
}
```

Failing config

```json
{
  "extract": {
    "input": [
      "**/*.{js,jsx}",
    ],
  },
}
```
