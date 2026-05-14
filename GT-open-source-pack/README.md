# Digital Clock - Multi-Timezone Time Display

A lightweight, dependency-free web app that displays the current time across 12 global time zones.

This project is designed as an educational open-source resource for beginners learning practical HTML, CSS, and JavaScript through a real-world use case.

## Preview

> Add a screenshot here after enabling GitHub Pages.

## Features

- Displays live time for 12 major global time zones
- Uses native browser APIs only
- No runtime dependencies
- Responsive layout for mobile, tablet, and desktop
- Accessible semantic HTML structure
- Beginner-friendly JavaScript code
- Clean separation of HTML, CSS, and JavaScript
- Includes contribution, security, and issue templates

## Time zones included

- India Standard Time
- UTC
- New York
- Los Angeles
- London
- Paris
- Dubai
- Singapore
- Tokyo
- Sydney
- Toronto
- São Paulo

## Project structure

```text
.
├── index.html
├── styles.css
├── script.js
├── tests/
│   └── smoke.test.js
├── docs/
│   ├── ROADMAP.md
│   └── MAINTAINER_NOTES.md
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml
│   │   ├── feature_request.yml
│   │   └── documentation.yml
│   ├── workflows/
│   │   └── ci.yml
│   └── pull_request_template.md
├── CONTRIBUTING.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
├── CHANGELOG.md
├── LICENSE
└── package.json
```

## Run locally

Clone the repository:

```bash
git clone https://github.com/mubeenferd14-prog/GT.git
cd GT
```

Open `index.html` in your browser.

Or use a local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Run checks

This project includes a small smoke test using Node.js only.

```bash
npm test
```

## Learning goals

This project helps learners understand:

- HTML document structure
- CSS grid and responsive design
- JavaScript `Date` usage
- Time zone formatting with `Intl.DateTimeFormat`
- DOM updates
- Accessibility basics
- Open-source repository hygiene
- Issue and pull request workflow

## GitHub Pages setup

To publish the project as a live demo:

1. Go to repository **Settings**.
2. Open **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` branch and `/root` folder.
5. Save.

After GitHub Pages is enabled, add the live demo link to the **About** section of the repository.

## Roadmap

See [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Contributing

Contributions are welcome. Start with [`CONTRIBUTING.md`](CONTRIBUTING.md).

Good beginner issues include:

- Add a dark/light theme toggle
- Improve mobile spacing
- Add keyboard accessibility checks
- Add more time zones
- Improve documentation
- Add screenshots

## Security

See [`SECURITY.md`](SECURITY.md) for responsible reporting and safe frontend practices.

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE).
