# Personal Portfolio Website (React JS)

A responsive single-page portfolio built with **React 18 + Vite**.
Sections: Home, About, Service, Portfolio (with filter), Resume (skill bars), Certificates, Contact (form validation).

## How to run (commands)

Install Node.js (v18 or above) first, then open a terminal inside this folder:

```bash
npm install        # downloads the required packages (only once)
npm run dev        # starts the website -> open http://localhost:5173
```

Other commands:

```bash
npm run build      # creates the production version in the "dist" folder
npm run preview    # previews the production build
```

## Folder structure

```
portfolio/
├── index.html                 -> main HTML page (loads fonts + React)
├── package.json               -> project info and commands
├── vite.config.js             -> Vite setup
├── public/                    -> put resume.pdf here for the "Download CV" button
└── src/
    ├── main.jsx               -> starting point of the app
    ├── App.jsx                -> joins all sections, handles scroll
    ├── styles.css             -> all the CSS (commented section by section)
    ├── assets/
    │   ├── hero-sitting.jpg   -> sitting photo (top / Hero section)
    │   └── about-standing.jpg -> standing photo (bottom / About section)
    ├── data/
    │   └── portfolioData.js   -> ALL text content (name, skills, projects...)
    ├── hooks/
    │   └── useTyping.js       -> typing text effect
    └── components/
        ├── Navbar.jsx   Hero.jsx   About.jsx   Services.jsx
        ├── Portfolio.jsx   Resume.jsx   Certificates.jsx   Contact.jsx
        ├── Footer.jsx   SectionTitle.jsx
```

## How to customise (important before submitting)

1. Open `src/data/portfolioData.js` and replace **"Your Name"**, email, phone, college, skills, projects, etc.
2. To change a photo, replace the files in `src/assets/` (keep the same file names).
3. Add your CV as `public/resume.pdf`.
4. Colours can be changed at the top of `src/styles.css` (`--primary`, `--dark`, `--light-bg`).

## React concepts used (useful for viva)

- **Components & props** - each section is a separate component; `SectionTitle` and `Timeline` are reusable.
- **useState** - mobile menu, project filter, contact form values/errors, back-to-top button.
- **useEffect** - scroll listener (active menu link) and the typing effect timer.
- **Custom hook** - `useTyping` in `src/hooks`.
- **List rendering with `map()` and `key`** - services, projects, skills, certificates.
- **Conditional rendering** - error messages, success message, open/close menu.
- **Controlled form + validation** - Contact component.
- **Responsive design** - CSS Grid, Flexbox and media queries.
