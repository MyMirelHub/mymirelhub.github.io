# Mirel Isaj, personal site

Built with Hugo. No external theme.

- Preview: `hugo server -D`
- New thought: `hugo new thoughts/my-idea.md`, write it, then remove `draft: true`. Give it `weight: 1` to put it first.
- Jobs: `data/jobs.yaml`
- Skills: `data/skills.yaml`
- Intro, open source and hobbies: `layouts/index.html`
- Colours and type: `static/style.css`

Pushing to `main` publishes the site through GitHub Actions. In the repository settings, set Pages > Source to "GitHub Actions" once.
