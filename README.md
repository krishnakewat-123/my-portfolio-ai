# Krishna Kumar Kewat — Portfolio

A static, responsive creative developer portfolio built with HTML5, CSS3, vanilla JavaScript and Bootstrap 5 icons/styles. No build step, Node.js or backend is required.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser. For the most reliable local preview, use VS Code with the Live Server extension.
3. Internet access is required for Google Fonts and Bootstrap CDN assets. The page structure and local images are included in this folder.

## Personalize your website

### Profile photo
Replace `images/profile-placeholder.svg` with your own image file, for example `images/profile.jpg`.
Then open `index.html` and change the hero image `src` from:
`images/profile-placeholder.svg`
to:
`images/profile.jpg`.

Use a portrait image with the subject centered and a transparent or uncluttered background if possible.

### Gallery photographs
The gallery currently uses 15 labelled SVG placeholders in `images/gallery/`.
1. Put your photographs in `images/gallery/` named `photo01.jpg` through `photo15.jpg`.
2. Open `js/script.js`.
3. Find the `galleryFiles` array and change its template path from:
   `images/gallery/photo${String(i+1).padStart(2,"0")}-placeholder.svg`
   to:
   `images/gallery/photo${String(i+1).padStart(2,"0")}.jpg`
4. Save and refresh. The lightbox automatically uses the same list.

You can use `.png`, `.webp` or `.jpg`; keep the file extension consistent with the path in `script.js`.

### Resume
Your supplied resume is included at `assets/Krishna_Kumar_Kewat_Resume.pdf`. Replace it with an updated PDF using the same filename to keep the download button working.

### Projects
Edit the project cards in `index.html`. Add a GitHub repository URL only when you have the correct repository link; the current resume did not provide project repository URLs.

### Contact form
This version uses direct email/telephone links rather than a non-functional fake form. To receive website form submissions, configure Netlify Forms or another form service before adding a form.

## Deploy to Netlify
1. Sign in to Netlify.
2. Choose **Add new site** → **Deploy manually**.
3. Drag the extracted `krishna-portfolio` folder (the folder containing `index.html`) into the deploy area.
4. Netlify will publish the static site. The included `netlify.toml` adds basic response headers.

## Deploy with GitHub Pages
1. Create a GitHub repository, for example `krishna-portfolio`.
2. Upload all contents of this folder to the repository root (make sure `index.html` is at the root).
3. Open repository **Settings** → **Pages**.
4. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site.

## Notes
- The website is static and does not need npm, Node.js, a database or a server.
- Bootstrap and Bootstrap Icons are loaded from public CDNs.
- Replace all photo placeholders before sharing the portfolio publicly.
- Verify your contact details and resume before deployment.
