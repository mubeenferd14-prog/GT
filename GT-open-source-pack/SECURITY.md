# Security Policy

## Supported versions

This project is currently early-stage. Security fixes apply to the latest version on the `main` branch.

## Reporting a vulnerability

If you find a security issue, please do not open a public issue with exploit details.

Instead, contact the maintainer privately or open a minimal issue that says a security concern exists without sharing sensitive details.

## Frontend security guidelines

This project aims to avoid common frontend risks by:

- Using native browser APIs
- Avoiding runtime dependencies
- Avoiding unsafe text injection
- Using `textContent` instead of `innerHTML`
- Keeping code simple and reviewable

## Scope

Relevant security issues may include:

- Cross-site scripting risks
- Unsafe DOM manipulation
- Insecure contributor changes
- Malicious links or injected content
- Leaked secrets in commits

This project should never require API keys or private credentials to run locally.
