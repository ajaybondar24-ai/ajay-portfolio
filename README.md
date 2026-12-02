# Ajay Bondar — Portfolio (HTML, CSS & JavaScript)

This is the static version of the original React + Vite portfolio. It uses no framework, package manager, build step, or external JavaScript dependencies.

## Files
- `index.html` — page structure and approved copy
- `style.css` — responsive design and visual styling
- `script.js` — mobile menu, scroll reveals, active navigation, contact form, and project gallery
- `site-config.js` — contact details and future project entries
- `assets/` — favicon and future images

## Preview
Open `index.html` in a browser. For the best local preview, use a simple static server, but GitHub Pages can serve these files directly.

## Configure contact details
Edit `site-config.js`:
- `email`: your email address
- `whatsapp`: country code + phone number, digits only
- `instagram`: full profile URL or username
- `linkedin`: full profile URL or profile slug
- `formEndpoint`: optional Formspree/Web3Forms endpoint

If `formEndpoint` is blank but `email` is filled, the form opens the visitor's email app with the message prefilled. If both are blank, the form remains safely disconnected and displays a setup message.

## Add projects
Add real projects to `window.PORTFOLIO_PROJECTS` in `site-config.js`. Put preview images inside `assets/` and use their relative paths, e.g. `assets/my-project.webp`. Each project can have `title`, `description`, `image`, `imageAlt`, `tags`, and `url`.

## Publish with GitHub Pages
1. Create a public repository named `ajay-portfolio`.
2. Upload the contents of this folder (not the outer folder itself).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. Wait for GitHub Pages to publish. Your site will be at `https://YOUR-USERNAME.github.io/ajay-portfolio/`.

No build command is needed.
