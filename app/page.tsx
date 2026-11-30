import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Mail, Code, Palette, ArrowRight, Sparkles, Zap, BriefcaseBusiness, Award } from "lucide-react"

export default function Portfolio() {
  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Figma",
    "Adobe XD",
    "Framer Motion",
    "Node.js",
    "PostgreSQL",
    "Git",
    "Responsive Design",
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-primary flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-accent" />
              NW
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">
                Projects
              </a>
              <a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">
                Experience
              </a>
              <a href="#certifications" className="text-muted-foreground hover:text-foreground transition-colors">
                Certifications
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Github className="h-5 w-5" />
              </a>

            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="mb-6">
              <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent border-accent/20">
                <Zap className="h-3 w-3 mr-1" />
                Available for new opportunities
              </Badge>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-foreground mb-6">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Nathaniel Wanner
              </span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Technology Enthusiast & Artist, Developer, and Problem Solver
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="group bg-primary hover:bg-primary/90">
                <a href="#projects">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button asChild
                variant="outline"
                size="lg"
                className="border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
              >
                <a href="#contact" className="flex items-center">
                  <Mail className="mr-2 h-4 w-4" />
                  Get In Touch
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">About Me</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I'm passionate about technology and enjoy building, managing, and troubleshooting systems. 
                I have hands-on experience in web development, server management, and networking, with a strong interest in learning new technologies and solving technical challenges. 
                Outside of work, I enjoy building and maintaining my home lab, experimenting with network configurations, and expanding my knowledge of IT infrastructure. 
                I'm always looking for opportunities to grow my skills, take on new challenges, and collaborate with others to create reliable and effective solutions.
              </p>
              {/*<p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                With expertise in modern web technologies and design principles, I bridge the gap between technical
                implementation and creative vision to deliver exceptional user experiences.
              </p> */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <Code className="h-5 w-5 text-primary" />
                  <span className="font-medium">Developer</span>
                </div>
                <div className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-accent" />
                  <span className="font-medium">Technical Artist</span>
                </div>
              </div>
              {/*<div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="hover:bg-accent/10 hover:border-accent/30 transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>*/}
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 via-accent/10 to-primary/30 p-8 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-accent/5 to-primary/10"></div>
                <div className="relative z-10 h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <Code className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">Frontend Developer</h3>
                    <p className="text-accent font-medium">UI/UX Enthusiast</p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-accent/20 blur-xl"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 rounded-full bg-primary/20 blur-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <BriefcaseBusiness className="h-6 w-6 text-primary" />
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Professional experience</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Experience</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A people-first problem solver who enjoys making technology work better for the people using it.
            </p>
          </div>
          <article className="rounded-xl border border-border/70 bg-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-xl font-semibold text-foreground">Blue Team Member</h3>
                <p className="text-muted-foreground mt-1">Sizzling Plater / Little Caesars</p>
              </div>
              <Badge variant="outline" className="w-fit">Dates: 12/26/2024 - Present</Badge>
            </div>
            <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc pl-5">
              <li>Worked close to full-time as part of the Blue Team.</li>
              <li>Strengthened communication and teamwork skills while supporting day-to-day operations.</li>
              <li>Trained new and currnet staff on company procedures and best practices.</li>
              <li>Assisted with management-level responsibilities to improve overall team performance.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Award className="h-6 w-6 text-accent" />
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Learning & credentials</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Education & Certifications</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A growing foundation across visual design, user interface design, business, and IT support.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: "CompTIA A+ Core 1 & Core 2", issuer: "CompTIA", year: "2026" },
              { name: "Graphic Design & Illustration", issuer: "College-level certificate", year: "2025" },
              { name: "UI Design", issuer: "College-level certificate", year: "2024" },
              { name: "Business Management", issuer: "College-level coursework", year: "2024" },
            ].map((credential) => (
              <article key={credential.name} className="rounded-xl border border-border/70 bg-card p-6 flex gap-4">
                <div className="h-10 w-10 shrink-0 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Award className="h-5 w-5 text-accent" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{credential.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{credential.issuer}</p>
                  <p className="text-sm text-muted-foreground mt-2">Year: {credential.year}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center rounded-2xl border border-border/70 bg-card px-6 py-14 sm:px-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
            <Code className="h-7 w-7 text-accent" aria-hidden="true" />
          </div>
          <Badge variant="outline" className="mb-4">Portfolio update in progress</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Projects are being refreshed</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            I&apos;m updating this section with selected work. In the meantime, have a look at my experience and design background.
          </p>
          <a href="#experience" className="mt-6 inline-flex items-center font-medium text-primary hover:underline">
            View my experience <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Let's Work Together</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            I'm always interested in new opportunities and exciting projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="group bg-primary hover:bg-primary/90">
              <a href="mailto:me@nathanielw.com">
                <Mail className="mr-2 h-4 w-4" />
                Send me an email
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">© 2026 Nathaniel Wanner. All rights reserved.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Made with ❤️ from{" "}
            <a
              href="https://tsunamidev.org"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-500 underline-offset-4 hover:text-blue-400 hover:underline"
            >
              Tsunami Development
            </a>.
          </p>
        </div>
      </footer>
    </div>
  )
}
