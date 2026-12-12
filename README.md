# Sujal Kamble • portfolio

Single-project React + TypeScript + Vite portfolio application.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Edit [site content](src/content.ts). The [research notes](spec/00-reference.md), [specification](specs.md) and [implementation plan](IMPLEMENTATION_PLAN.md) document the design and changes.

## Verify

```sh
npm run check
npm run build
python3 -m venv .venv
.venv/bin/python -m pip install -r tests/requirements.txt
.venv/bin/python tests/smoke.py
```

The smoke suite uses Chrome and Selenium Manager. It serves the production build on an ephemeral loopback port, runs desktop and mobile checks and saves screenshots under test-results. The app's original integrations may contact their public services during testing.
