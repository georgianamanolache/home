# Academic homepage

A custom single-page academic website inspired by Georgiana Manolache's CV. No installation, build, framework, or external assets required.

## Preview
Open `index.html` in your browser. The website works from local files, including its content and images.

## Customize
- `data.js`: profile information, links, interests, education, experience, training, research, publications and references. Publication IDs connect the research entries to the publications below.
- `style.css`: layout, colors, typography, mobile styles.
- `index.html`: header, navigation and page structure. Edit the name and subtitle here if necessary.
- `images/profile.jpg`: profile photo extracted from the supplied CV.
- `files/cv.pdf`: downloadable CV. Replace when updated.

Content is based on the provided CV; check dates, publication details and all external links before publishing. The spelling “Argentic AI” was normalized to “Agentic AI.” The template does not add a PhD entry absent from the source CV.

## Replace the existing Home repository
1. Open Home in GitHub Desktop. Commit any work you want to keep. Create and publish a backup branch if desired, then switch back to your default branch.
2. Repository > Show in Finder. Show hidden files (Cmd+Shift+.). Remove old project files **except `.git`**. Do not copy the enclosing academic-homepage directory itself; copy all its contents, including `.nojekyll`, into Home.
3. Review the changes, commit them, and push origin.
4. On GitHub, Settings > Pages > Build and deployment: choose Deploy from a branch, select your default branch and `/ (root)`, then Save. Remove old deployment workflows if present and no longer needed (review first).
5. Open the published Pages URL. For a repository named Home the path is normally `/Home/`. All asset links are relative, so no base URL configuration is necessary.
