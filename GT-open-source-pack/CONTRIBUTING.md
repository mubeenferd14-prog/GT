# Contributing

Thank you for considering a contribution to Digital Clock - Multi-Timezone Time Display.

This project is beginner-friendly. Small improvements are welcome.

## Ways to contribute

- Improve documentation
- Add screenshots
- Report bugs
- Improve accessibility
- Add useful time zones
- Improve mobile layout
- Add simple tests
- Refactor code for readability

## Before you start

1. Check existing issues.
2. Open a new issue if your change is large.
3. Keep changes focused and easy to review.

## Local setup

```bash
git clone https://github.com/mubeenferd14-prog/GT.git
cd GT
npm test
```

Open `index.html` in a browser to test the UI.

## Pull request checklist

Before opening a pull request:

- The page loads correctly in a browser
- `npm test` passes
- No unsafe DOM patterns are introduced
- Documentation is updated if behavior changes
- The change is small enough to review easily

## Code style

- Use clear variable names
- Prefer simple JavaScript over complex abstractions
- Keep runtime dependencies at zero unless there is a strong reason
- Use `textContent` instead of `innerHTML` when inserting text
- Keep accessibility in mind
