# Portfolio Setup Guide

## Quick Start

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Start Development Server**

   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Customization Checklist

### ✅ Personal Information

- [ ] Update contact details in `src/components/Contact.tsx`
- [ ] Add your CV file to `public/` folder
- [ ] Update social media links
- [ ] Modify project descriptions in `src/i18n/locales/`

### ✅ SEO & Meta

- [ ] Update website URL in `public/index.html`
- [ ] Add your actual domain to `public/sitemap.xml`
- [ ] Update Open Graph image (`public/og-image.png`)
- [ ] Add favicon (`public/favicon.ico`)

### ✅ Content

- [ ] Update hero section with your name and title
- [ ] Add your actual projects and descriptions
- [ ] Update skills list in About section
- [ ] Add your professional bio

### ✅ Styling

- [ ] Customize colors in `tailwind.config.js`
- [ ] Update fonts if needed
- [ ] Modify animations and transitions

## File Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Projects.tsx    # Projects showcase
│   ├── Contact.tsx     # Contact form & info
│   └── Footer.tsx      # Footer
├── contexts/           # React contexts
│   └── ThemeContext.tsx # Dark/light mode
├── hooks/              # Custom hooks
│   └── useLanguage.ts  # Language switching
├── i18n/               # Internationalization
│   ├── index.ts        # i18n configuration
│   └── locales/        # Translation files
│       ├── en.json     # English translations
│       └── ar.json     # Arabic translations
├── App.tsx             # Main app component
├── index.tsx           # App entry point
└── index.css           # Global styles
```

## Features Implemented

- ✅ React 18 with TypeScript
- ✅ Tailwind CSS with custom theme
- ✅ Dark/Light mode toggle
- ✅ Arabic/English bilingual support
- ✅ RTL layout for Arabic
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth animations with Framer Motion
- ✅ SEO optimization
- ✅ Contact form
- ✅ Social media links
- ✅ Professional sections
- ✅ Custom MR0 logo design

## Deployment Options

### Netlify

1. Build: `npm run build`
2. Deploy `build` folder to Netlify
3. Configure custom domain

### Vercel

1. Connect GitHub repository
2. Auto-deploy on push

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json
3. Run: `npm run deploy`

## Support

For questions or issues, please check the README.md file or create an issue in the repository.
