# Codex Shooter

This is a lightweight browser-based top-down shooter written with HTML5 canvas.

## How to Play

- **Move:** WASD keys
- **Shoot:** Left mouse button
- **Switch weapons:** Keys 1/2/3
- **Cheat code:** Type `amsamms` during the game to enable god mode
- A health bar at the top-left indicates remaining health
- A kill counter tracks how many enemies you've defeated

## Running Locally

Open `index.html` in any modern browser. No additional dependencies are required.

If you want to run a local web server, you can use Python:

```bash
python3 -m http.server
```

Then open `http://localhost:8000` in your browser.

## Hosting Online

You can publish the game using GitHub Pages:

1. Commit all files to a GitHub repository.
2. In repository settings, open **Pages** and choose the `main` branch as the source.
3. Save the settings and wait for GitHub to deploy the site.
4. Visit the provided URL (usually `https://<username>.github.io/<repo>`) to play the game online.

Any other static hosting provider will also work as long as it serves these files.
