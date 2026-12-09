# The Wagon Site

The Wagon Site is a collection of games, bookmarklets, projects, and other resources created by JackWagon885. The site is also available through the [bookmarklet launcher](./Launcher.js).

## Deploy with Vercel

This repository is a static website; it does not need a build step or environment variables. The included `vercel.json` sets the output directory to the repository root and redirects `/` to `/Pages/Home.html`. `.vercelignore` leaves out local editor state and installed dependencies.

### Connect the Git repository

1. In Vercel, choose **Add New → Project** and import this repository.
2. Keep the project root directory as `.` (the repository root).
3. Use the **Other** framework preset, leave the build and install commands empty, and set the output directory to `.`. The checked-in `vercel.json` also applies the root-page redirect.
4. Deploy. Vercel can then create preview deployments for branches and production deployments from the configured production branch.

For local testing, the existing `npm start` command serves the site on port 5000.

## Keep this fork in sync

The GitHub Actions workflow in `.github/workflows/sync-upstream.yml` merges `The-Wagonization/The-Wagon-Site`'s `main` branch into this fork's `main` daily at 04:17 UTC. You can also run it from the repository's **Actions** tab with **Run workflow**. If upstream changes conflict with this fork, the workflow stops without pushing so the conflict can be resolved manually.

Join the [Discord](https://discord.com/invite/mSZ2YWzg68).
