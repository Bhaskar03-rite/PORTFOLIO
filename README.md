# Portfolio of Sangana Venkata Bhaskar Reddy

My personal portfolio: a single-page website covering my experience, skills, projects and certifications as a Full-Stack Developer & Product Engineer. It is plain HTML, CSS and JavaScript, hosted for free on GitHub Pages.

**Live site:** https://bhaskar03-rite.github.io/PORTFOLIO/

![Sangana Venkata Bhaskar Reddy, Full-Stack Developer and Product Engineer](assets/images/og-image.jpg)

## Features

- Dark theme by default, with a light theme that is remembered between visits
- Responsive layout for phones, tablets and desktops
- Small interactive illustrations that show the idea behind each project
- A skills list that highlights the core stack, and what was used in each project
- Live typing text in the hero, and sections whose text, buttons, icons and cards animate in on every visit
- Certificates that open in a viewer when clicked
- Resume within reach in the header, hero, contact section and footer
- Project contributions that fold away, closed at first on phones
- A clean black-on-white layout when the page is printed
- Contact form that needs no server
- Keyboard and screen reader support, and reduced motion for visitors who prefer it
- Search and social sharing tags
- Automatic deployment on every push to `main`

## Technologies

| Part | Used here |
| --- | --- |
| Page | HTML5, CSS3 and vanilla JavaScript, with no framework, build step or package to install |
| Font | [Instrument Sans](https://github.com/Instrument/instrument-sans), stored in this repository |
| Icons | [Lucide](https://lucide.dev), and [Bootstrap Icons](https://icons.getbootstrap.com) for the GitHub and LinkedIn marks |
| Contact form | [FormSubmit](https://formsubmit.co), free |
| Hosting | GitHub Pages and GitHub Actions, free for public repositories |

## Folder structure

```text
.
├── index.html                     All page content
├── css/style.css                  All styles; colours are at the top
├── js/
│   ├── theme.js                   Applies the saved theme, and starts a refresh at the top
│   └── script.js                  Menu, theme toggle, project details, illustrations, contact form
├── assets/
│   ├── documents/resume.pdf       The file behind "Download Resume"
│   ├── fonts/                     Instrument Sans and its license
│   ├── icons/                     Browser tab and home screen icons
│   └── images/
│       ├── profile.jpg            Portrait
│       ├── certificates/          Certificate images opened from the Certifications section
│       ├── avatar.jpg             Small face crop next to the name in the header
│       └── og-image.jpg           Preview shown when the link is shared
├── .github/workflows/deploy.yml   Publishes the site
├── robots.txt, sitemap.xml        For search engines
├── LICENSE
└── README.md
```

## Run it locally

You need Python 3, or any other simple web server.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000. Press `Ctrl+C` in the terminal to stop.

## Publish it on GitHub Pages

### 1. Push the project

Create an empty **public** repository on GitHub first. This project uses `PORTFOLIO`.

Set your name and email once per computer. Use the email address of your GitHub account.

```bash
git config --global user.name "Sangana Venkata Bhaskar Reddy"
git config --global user.email "YOUR-GITHUB-EMAIL"
```

Then, inside the project folder:

```bash
git init
git add .
git commit -m "Initial professional portfolio"
git branch -M main
git remote add origin https://github.com/Bhaskar03-rite/PORTFOLIO.git
git push -u origin main
```

GitHub does not accept your account password here. In the VS Code terminal, a browser window opens so you can sign in. In any other terminal, install the GitHub CLI (`brew install gh`) and run `gh auth login` before pushing.

### 2. Turn on GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings**, then **Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. If the first run failed, that is expected: it started before Pages was turned on. Open it and choose **Re-run all jobs**.
5. When the run has a green tick, open https://bhaskar03-rite.github.io/PORTFOLIO/.

If you rename the repository, the address changes with it. The site keeps working, because the workflow updates its full URLs.

### 3. Publish later changes

```bash
git add .
git commit -m "Update portfolio"
git push origin main
```

The workflow then deploys the new version by itself.

## Update the content

### Resume

1. Export your resume as a PDF.
2. Replace `assets/documents/resume.pdf`, keeping the same file name.
3. Commit and push.

The PDF is public, so remove anything private first, such as your date of birth or home address. Git ignores Word files here, which keeps the original off GitHub.

### Photograph

1. Replace `assets/images/profile.jpg`, keeping the same file name. A portrait at least 1000 pixels wide and under 300 KB works best. The dark theme fades the edges of the photo, so a dark background suits it.
2. Update the `alt` text next to `profile.jpg` in `index.html`.
3. Replace `assets/images/avatar.jpg` with a square crop of the face, 176 by 176 pixels.
4. Replace the browser tab and home screen icons in `assets/icons/`: `favicon.png` (96 by 96 pixels) and `apple-touch-icon.png` (180 by 180 pixels).
5. Replace `assets/images/og-image.jpg` (1200 by 630 pixels), which still shows the old photo when the link is shared.

If the photo has different proportions, change its `width` and `height` in `index.html` and adjust `object-position` under "Hero" in `css/style.css`.

### Text, jobs, projects and skills

Everything is in `index.html`, in sections marked with comments such as `<!-- ===== Projects ===== -->`.

| To change | Do this |
| --- | --- |
| Current job | Edit the hero card, the About text, the job in Experience, the Projects introduction, the signature illustration, and the page description and `worksFor` near the top of the file |
| Add a job | Copy the `<li class="job job--current">` block, remove `job--current`, and edit it |
| Add a project | Copy an `<article class="project">` block and give it new `id` values |
| Link a repository or demo | Follow the comment at the start of the Projects section |
| Live typing text | Edit `data-phrases` under "Hero", with a vertical bar between phrases, and the plain sentence below it |
| Add a certificate | Save the image in `assets/images/certificates/`, copy an `<li>` in `<ul class="certs">`, and set its link, `data-width` and `data-height` |
| Add a skill | Add an `<li>` in the right category. `data-used` lists the projects that used it, and `class="is-core"` highlights it as core stack |
| Colours | Edit the variables at the top of `css/style.css` |

Time in the current job and the copyright year update by themselves.

## Contact form

Messages go through FormSubmit to the address in the `action` of the form in `index.html`. There is no account and no secret key.

**Confirm the form once after the first deployment:**

1. Send yourself a message from the live site. The page should say that the form is waiting to be confirmed.
2. Open the email from FormSubmit and confirm. Check the spam folder if it is not there. FormSubmit keeps messages sent before you confirm.
3. Send another message to check that it arrives.

To use another address, change it in `action`, in the two `mailto:` links and in `data-copy`, then confirm the new address the same way. The form does not work when `index.html` is opened directly as a file.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| The workflow stops with "Get Pages site failed" | Set **Settings > Pages > Source** to **GitHub Actions**, then re-run the workflow |
| `git push` asks for a password, or says password authentication was removed | Sign in with VS Code or `gh auth login`, as described in step 1 |
| `git push` is refused "without `workflow` scope" | Your access token cannot change workflow files. Sign in with `gh auth login`, or use a token with the `repo` and `workflow` scopes |
| The workflow stops with "Not found: ..." | A file is missing or its name differs. `Profile.jpg` and `profile.jpg` are different files on GitHub |
| The site shows a 404 page | Check that the latest run in **Actions** has a green tick and that `PORTFOLIO` is in capitals in the address, then wait a few minutes |
| The old version still appears | Reload with `Cmd+Shift+R` or `Ctrl+Shift+R`, or wait a few minutes |
| A script, font or image from another website does not load | Allow its domain in the `Content-Security-Policy` tag at the top of `index.html` |

## License

The source code is available under the [MIT License](LICENSE). My photograph, resume and personal details are not part of that license, so please replace them with your own if you reuse this project. Instrument Sans is licensed under the [SIL Open Font License](assets/fonts/OFL.txt).
