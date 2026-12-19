
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  Code,
  Palette,
  ArrowRight,
  Sparkles,
  Zap,
  BriefcaseBusiness,
  Award,
  Cpu,
} from "lucide-react"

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

              <Button
                asChild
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

            {/* About Me */}
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent mb-4">
                Get to know me
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                About Me
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                I'm passionate about technology and enjoy building, managing,
                and troubleshooting systems. My interests span web development,
                server administration, networking, and user interface design.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I enjoy working through challenges, getting hands-on with new
                technologies, and finding practical ways to turn ideas into
                working solutions. Outside of work, I spend time developing
                my skills and maintaining my home lab.
              </p>
            </div>

            {/* Highlight Card */}
            <div className="relative">
              <div className="min-h-[380px] rounded-2xl border border-border bg-card p-8 sm:p-12 relative overflow-hidden flex items-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-accent/5 to-primary/10" />

                <div className="relative z-10">
                  <div className="w-24 h-24 mb-8 rounded-2xl bg-accent/10 flex items-center justify-center">
                    <Cpu className="h-12 w-12 text-accent" />
                  </div>

                  <h3 className="text-3xl font-bold text-foreground mb-6">
                    Always building. Always learning.
                  </h3>

                  <p className="text-muted-foreground text-lg leading-relaxed">
                    From developing websites to configuring servers and
                    networks, I enjoy exploring how technology works and
                    putting that knowledge into practice.
                  </p>
                </div>

                <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-accent/10 blur-2xl" />
                <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full bg-primary/10 blur-2xl" />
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
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Professional experience
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Experience
            </h2>

            <p className="text-lg text-muted-foreground max-w-2xl">
              A strong team player who values communication, reliability, 
              and getting the job done right.
            </p>
          </div>

          <article className="rounded-xl border border-border/70 bg-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Blue Team Member
                </h3>
                <p className="text-muted-foreground mt-1">
                  Sizzling Platter / Little Caesars
                </p>
              </div>

              <Badge variant="outline" className="w-fit">
                Dates: 12/26/2024 - 12/31/2026
              </Badge>
            </div>

            <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc pl-5">
              <li>Worked close to full-time as part of the Blue Team.</li>
              <li>
                Strengthened communication and teamwork skills while
                supporting day-to-day operations.
              </li>
              <li>
                Trained new and current staff on company procedures and
                best practices.
              </li>
              <li>
                Assisted with management-level responsibilities to improve
                overall team performance.
              </li>
            </ul>
          </article>
          <br></br>
          <article className="rounded-xl border border-border/70 bg-card p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  Security Employee Screener
                </h3>
                <p className="text-muted-foreground mt-1">
                  Unifi
                </p>
              </div>

              <Badge variant="outline" className="w-fit">
                Dates: TBD
              </Badge>
            </div>

            <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc pl-5">
              <li>Respond to security concerns, alarms, and emergencies.</li>
              <li>
                Verify identification and access credentials for employees, visitors, and contractors.
              </li>
              <li>
                Conduct security screenings, including bag checks and inspections.
              </li>
              <li>
                Monitor facility access and perform routine security patrols.
              </li>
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
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Learning & credentials
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Education & Certifications
            </h2>

            <p className="text-lg text-muted-foreground max-w-2xl">
              A growing foundation across visual design, user interface
              design, business, and IT support.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                name: "CompTIA A+ Core 1 & Core 2",
                issuer: "CompTIA",
                year: "2026",
              },
              {
                name: "Graphic Design & Illustration",
                issuer: "College-level certificate",
                year: "2025",
              },
              {
                name: "UI Design",
                issuer: "College-level certificate",
                year: "2024",
              },
              {
                name: "Business Management",
                issuer: "College-level coursework",
                year: "2024",
              },
            ].map((credential) => (
              <article
                key={credential.name}
                className="rounded-xl border border-border/70 bg-card p-6 flex gap-4"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Award className="h-5 w-5 text-accent" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-semibold text-foreground">
                    {credential.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    {credential.issuer}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Year: {credential.year}
                  </p>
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

          <Badge variant="outline" className="mb-4">
            Portfolio update in progress
          </Badge>

          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Projects are being refreshed
          </h2>

          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            I'm updating this section with selected work. In the meantime,
            have a look at my experience and design background.
          </p>

          <a
            href="#experience"
            className="mt-6 inline-flex items-center font-medium text-primary hover:underline"
          >
            View my experience
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Let's Work Together
          </h2>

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
          <p className="text-muted-foreground">
            © 2026 Nathaniel Wanner. All rights reserved.
          </p>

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
