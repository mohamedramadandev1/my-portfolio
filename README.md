# Mohamed Ramadan - React Developer Portfolio

A professional, SEO-optimized personal portfolio website built with React, TypeScript, and Tailwind CSS. Features bilingual support (Arabic/English), dark/light mode, and responsive design.

## 🚀 Features

- **Modern Tech Stack**: React 18, TypeScript, Tailwind CSS
- **Bilingual Support**: Arabic (RTL) and English (LTR) with i18next
- **Dark/Light Mode**: Toggle between themes with persistent storage
- **Responsive Design**: Mobile-first approach, works on all devices
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards
- **Smooth Animations**: Framer Motion for enhanced UX
- **Professional Sections**: Hero, About, Projects, Contact, Footer
- **Contact Form**: Functional contact form with validation
- **Social Links**: GitHub, LinkedIn, Gmail, WhatsApp, Facebook

## 🎨 Design

- **Primary Color**: Egyptian Blue (#1034A6)
- **Custom Logo**: MR0 design
- **Typography**: Inter (English) / Cairo (Arabic)
- **Icons**: Font Awesome 6
- **Animations**: Smooth transitions and hover effects

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/mohamedramadan/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🛠️ Customization

### Personal Information

Update the following files with your information:

1. **Contact Details** (`src/components/Contact.tsx`):

   - Email address
   - Phone number
   - Location
   - Social media links

2. **Translations** (`src/i18n/locales/`):

   - Update `en.json` and `ar.json` with your content
   - Modify project descriptions and skills

3. **SEO Meta Tags** (`public/index.html`):

   - Update title, description, and Open Graph tags
   - Add your actual website URL

4. **CV Download** (`src/components/Hero.tsx`):
   - Add your CV file to the `public` folder
   - Update the download link

### Styling

- **Colors**: Modify `tailwind.config.js` for custom color schemes
- **Fonts**: Update Google Fonts imports in `public/index.html`
- **Animations**: Customize Framer Motion animations in components

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌐 SEO Features

- Semantic HTML structure
- Meta tags for search engines
- Open Graph tags for social sharing
- Twitter Card support
- Structured data ready
- Fast loading with optimized assets

## 🚀 Deployment

### Netlify

1. Build the project: `npm run build`
2. Deploy the `build` folder to Netlify
3. Configure custom domain and SSL

### Vercel

1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to `package.json`
3. Run: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/mohamedramadan/portfolio/issues).

## 📞 Contact

**Mohamed Ramadan** - React Developer

- Email: mohamed.ramadan@example.com
- LinkedIn: [linkedin.com/in/mohamedramadan](https://linkedin.com/in/mohamedramadan)
- GitHub: [github.com/mohamedramadan](https://github.com/mohamedramadan)

---

⭐ Star this repository if you found it helpful!
