# Suryansh Gupta — E-Portfolio

## Add a project
1. Create a new folder inside `Projects/`.
2. Add your project documents (PDF, XLSX, PPTX, images, etc.).
3. Add a `project.json` file inside that folder. Example:

```json
{
  "title": "Project title",
  "category": "Financial Analytics",
  "description": "Short explanation of what the project explored.",
  "skills": ["Excel", "Financial Analysis"],
  "featured": false
}
```

4. Commit and push your changes using GitHub Desktop. GitHub Pages automatically rebuilds the site and scans folders.

**No project.json?** The build still detects the folder and documents. It uses the folder name as the title and a default description.

## Certificates and resume
- Add certificate PDFs to `Certificates/`; they appear automatically.
- Add your resume PDF as `Resume/resume.pdf` to activate the View Resume button.

## Personal links
Edit `portfolio.json` to replace email, LinkedIn and GitHub placeholders.

## Publish
Repository settings → Pages → Build and deployment → Source: **GitHub Actions**. The workflow in `.github/workflows/pages.yml` deploys the site.
