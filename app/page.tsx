"use client";

import { useState } from "react";
import { Mail, ExternalLink, ArrowDown, Code2, Palette, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/footer";
import ThemeToggle from "@/components/theme-toggle";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
  };

  const projects = [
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
  ];

  const skills = {
    frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn/ui"],
    backend: ["Supabase", "Node.js", "PostgreSQL", "REST APIs"],
    tools: ["Git", "VS Code", "Figma", "Vercel"]
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Code2 className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-xl tracking-tight">Rafael</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {["about", "projects", "skills", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-colors hover:text-primary ${
                  activeSection === section ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {section}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                const isDark = document.documentElement.classList.contains("dark");
                document.documentElement.classList.toggle("dark", !isDark);
              }}
            >
              <span className="text-lg">☀️</span>
            </Button>
            <Button>
              <a href="#contact" className="no-underline">Get in touch</a>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="min-h-screen flex items-center pt-16">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm mb-6">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Available for freelance
            </div>

            <h1 className="text-7xl md:text-8xl font-semibold tracking-tighter mb-6">
              Hi, I'm Rafael.
            </h1>

            <p className="text-3xl md:text-4xl text-muted-foreground mb-8 tracking-tight">
              I build clean, fast, and thoughtful digital experiences.
            </p>

            <p className="max-w-md text-lg text-muted-foreground mb-10">
              Full Stack Developer specializing in modern web applications with Next.js, TypeScript, and Supabase.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="text-base px-8"
              >
                View my work
                <ArrowDown className="ml-2 w-4 h-4" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="text-base px-8"
              >
                Let's talk
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 border-t border-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <div className="sticky top-24">
                <div className="uppercase text-xs tracking-[3px] text-muted-foreground mb-3">CHAPTER 01</div>
                <h2 className="text-5xl font-semibold tracking-tighter">About me</h2>
              </div>
            </div>

            <div className="md:col-span-7 space-y-8 text-lg text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate full-stack developer who loves creating elegant solutions to complex problems.
                With expertise in modern web technologies, I focus on building fast, accessible, and beautiful digital experiences.
              </p>

              <p>
                When I'm not coding, you'll find me exploring new design trends, contributing to open source,
                or thinking about how technology can solve meaningful problems.
              </p>

              <div className="pt-6">
                <a href="#" className="inline-flex items-center gap-2 text-primary hover:underline">
                  Download Resume <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-muted/30 border-t border-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="uppercase text-xs tracking-[3px] text-muted-foreground mb-3">CHAPTER 02</div>
              <h2 className="text-5xl font-semibold tracking-tighter">Selected Work</h2>
            </div>
            <p className="text-muted-foreground max-w-xs text-right">
              Here are some of my recent projects.
              I'll be adding your web apps here.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card key={index} className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-border">
                <CardContent className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <Button variant="outline" className="flex-1" >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        Live Demo <ExternalLink className="ml-2 w-4 h-4" />
                      </a>
                    </Button>
                    <Button variant="outline" className="flex-1" >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Code2 className="mr-2 w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-muted-foreground">
              More projects coming soon. Replace the placeholder content above with your actual work.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-24 border-t border-border">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <div className="sticky top-24">
                <div className="uppercase text-xs tracking-[3px] text-muted-foreground mb-3">CHAPTER 03</div>
                <h2 className="text-5xl font-semibold tracking-tighter">Skills &amp; Tools</h2>
              </div>
            </div>

            <div className="md:col-span-7 space-y-12">
              <div>
                <h3 className="font-semibold mb-6 flex items-center gap-3">
                  <Palette className="w-5 h-5" /> Frontend
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.frontend.map(skill => (
                    <Badge key={skill} variant="outline" className="px-5 py-2 text-sm">{skill}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-6 flex items-center gap-3">
                  <Database className="w-5 h-5" /> Backend &amp; Infrastructure
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.backend.map(skill => (
                    <Badge key={skill} variant="outline" className="px-5 py-2 text-sm">{skill}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-6 flex items-center gap-3">
                  <Code2 className="w-5 h-5" /> Tools &amp; Others
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.tools.map(skill => (
                    <Badge key={skill} variant="outline" className="px-5 py-2 text-sm">{skill}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="uppercase text-xs tracking-[3px] text-muted-foreground mb-3">CHAPTER 04</div>
            <h2 className="text-5xl font-semibold tracking-tighter mb-6">Let's work together</h2>
            <p className="text-xl text-muted-foreground mb-12">
              I'm currently available for freelance projects and interesting opportunities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base px-10" >
                <a href="mailto:kaleb.hmar@gmail.com">
                  <Mail className="mr-3 w-5 h-5" />
                  Send me an email
                </a>
              </Button>

              <Button size="lg" variant="outline" className="text-base px-10" >
                <a href="https://github.com/kaleb-hmar" target="_blank" rel="noopener noreferrer">
                  <Code2 className="mr-3 w-5 h-5" />
                  GitHub
                </a>
              </Button>
            </div>

            <p className="mt-12 text-sm text-muted-foreground">
              Or reach out on LinkedIn or Twitter
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
