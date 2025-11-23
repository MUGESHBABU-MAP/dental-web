# VR Dental Care — Static Website

Folder structure
- index.html
- about.html
- services.html
- contact.html
- assets/
  - css/style.css
  - js/script.js
  - images/ (placeholder links in README.txt)

How to edit the contact form (Formspree)
1. Create a Formspree form at https://formspree.io/ and copy the form endpoint (looks like https://formspree.io/f/xxxxx).
2. Open assets/js/script.js and replace the FORMSPREE_ENDPOINT string with your endpoint.
3. Optionally adjust form fields in contact.html to match Formspree field naming.

Deploy to GitHub Pages
1. Create a new GitHub repository (e.g. VR-Dental-Care) and push the contents of this folder as the repository root.
2. In the repository Settings → Pages, set the source to the main branch and root folder (or gh-pages branch if using that).
3. GitHub will serve the site at https://<your-username>.github.io/<repo-name>/ (or via custom domain if configured).

Notes
- Images currently use Unsplash links. Replace with optimized images in assets/images/ for better performance.
- Replace the placeholder email/phone/address with real clinic details.
- The SVG favicon is embedded as a data URI in each HTML file.
