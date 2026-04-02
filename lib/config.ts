export const siteConfig = {
  name: "Rafael Mizo",
  title: "Full Stack Developer",
  email: "kaleb.hmar@gmail.com",
  github: "https://github.com/kaleb-hmar",
  description: "Full Stack Developer specializing in modern web applications.",

  // Easy to customize sections
  hero: {
    greeting: "Hi, I'm Rafael.",
    subtitle: "I build clean, fast, and thoughtful digital experiences.",
    bio: "Full Stack Developer specializing in modern web applications with Next.js, TypeScript, and Supabase."
  },

  about: {
    text: `I'm a passionate full-stack developer who loves creating elegant solutions to complex problems.
With expertise in modern web technologies, I focus on building fast, accessible, and beautiful digital experiences.`,
  },

  // Add your projects here easily
  projects: [
    {
      title: "Your First Web App",
      description: "Replace this with your first deployed web application. Add a short description and link.",
      tech: ["Next.js", "TypeScript", "Tailwind"],
      link: "#",
      github: "#"
    },
    {
      title: "Project Two",
      description: "Add your second project here. Keep descriptions concise and impactful.",
      tech: ["React", "Supabase", "Shadcn"],
      link: "#",
      github: "#"
    }
  ],

  // Add your skills here
  skills: {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    backend: ["Supabase", "Node.js", "PostgreSQL", "REST APIs"],
    tools: ["Git", "VS Code", "Figma", "Vercel"]
  }
} as const;
