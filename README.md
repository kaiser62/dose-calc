# Pediatric Weight-Based Dose Calculator

A simple, static web application to calculate pediatric drug dosages based on weight. This project is built with pure HTML, CSS, and vanilla JavaScript.

This project contains two separate parts: a static frontend website and a standalone backend worker.

## Project Structure

- `public/`: Contains the static web application (HTML, CSS, JS).
- `worker/`: Contains a minimal Cloudflare Worker for a backend health check.
- `wrangler.toml`: Configuration for deploying the Cloudflare Worker.

## Deployment

### Frontend (Static Web App)

The `public` directory can be deployed to any static hosting service, such as **Cloudflare Pages**.

1.  Push your code to a GitHub or GitLab repository.
2.  In the Cloudflare dashboard, go to **Workers & Pages** > **Create application** > **Pages**.
3.  Connect to your Git repository.
4.  For the build settings, set the **Build output directory** to `public`. No build command is needed.
5.  Deploy the site.

### Backend (Cloudflare Worker)

The `worker` directory can be deployed as a standalone Cloudflare Worker using Wrangler.

1.  **Install Wrangler**: `npm install -g wrangler`
2.  **Deploy the worker**: Run `wrangler deploy` from the project root. This will deploy the worker defined in `worker/index.js` according to the `wrangler.toml` configuration.

## Disclaimer

This tool is for educational and demonstrational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for medical decisions.
