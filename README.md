# Rafael Mizo - Portfolio

A clean, modern, and **easily customizable** portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Features

- Modern minimalist design with excellent typography
- Dark/light mode support
- Fully responsive layout
- Smooth scrolling navigation
- Easy-to-customize content system
- SEO-friendly

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your portfolio.

## 🎨 How to Customize

All content is managed in `lib/config.ts`. Edit this single file to update your portfolio:

### 1. Personal Information
Update `name`, `title`, `email`, `github`, etc.

### 2. Hero Section
Edit the `hero` object with your greeting and bio.

### 3. Projects
Add your real projects in the `projects` array:
```ts
{
  title: "My Awesome App",
  description: "What this project does...",
  tech: ["Next.js", "TypeScript", "Supabase"],
  link: "https://myapp.com",
  github: "https://github.com/username/repo"
}
```

### 4. Skills
Update the `skills` object with your own skills and categories.

### 5. About Text
Modify the `about.text` field.

## 🛠 Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **Lucide React** (icons)

## Deploy to Vercel

Click the button below to deploy:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fkaleb-hmar%2Fportfolio)

---

**Made with ❤️ using Claude Code**
