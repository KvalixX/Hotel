import Link from "next/link"
import { ArrowRight, ChevronDown, ChevronRight, ClipboardList, Gauge, LifeBuoy, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Logo className="text-primary" />
        <nav className="hidden items-center gap-10 text-sm font-medium uppercase tracking-widest text-muted-foreground md:flex">
          <a href="#approach" className="hover:text-primary transition-colors">Our approach</a>
          <a href="#capabilities" className="hover:text-primary transition-colors">Capabilities</a>
          <a href="#story" className="hover:text-primary transition-colors">The story</a>
        </nav>
        <Link
          href="/login"
          className="group flex items-center gap-2 text-sm uppercase tracking-widest text-primary transition-colors hover:text-primary/80"
        >
          Open workspace <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </header>
      <main>
        {/* Hero Section */}
        <section className="relative flex min-h-[85vh] w-full flex-col items-center justify-center px-5 py-24 text-center md:px-10 md:py-32 overflow-hidden">
          {/* Background Image & Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/images/hotel_bouchra_hero.jpg" 
              alt="Luxury Hotel" 
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/70" />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center">
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className="h-px w-8 bg-primary"></div>
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                Hotel Bouchra
              </span>
              <div className="h-px w-8 bg-primary"></div>
            </div>
            <h1 className="max-w-4xl font-serif text-5xl leading-[1.1] tracking-tight text-white md:text-7xl">
              Good hospitality begins <br/><em className="text-primary not-italic">behind the scenes.</em>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/80">
              Hotel Bouchra gives your team one clear view of every essential asset, every request, and every quiet detail that keeps a stay exceptional.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
              <Link
                href="/login"
                className="flex items-center gap-2 bg-primary px-8 py-4 text-sm font-medium uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Enter the workspace
              </Link>
            </div>
          </div>
        </section>

        {/* New Luxury Section */}
        <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
          <div className="grid items-center gap-16 md:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden md:aspect-square">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop"
                alt="Hotel Reception"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start space-y-6">
              <div className="flex items-center space-x-4">
                <div className="h-12 w-px bg-primary"></div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                  Discover Our Hotel
                </span>
              </div>
              <h2 className="font-serif text-5xl leading-tight text-foreground md:text-6xl">
                Enjoy A Luxury<br />Experience
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <Link
                href="#"
                className="group mt-4 flex items-center gap-2 text-sm uppercase tracking-widest text-primary transition-colors hover:text-primary/80"
              >
                Discover More
                <ChevronRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* Approach Section */}
        <section id="approach" className="bg-secondary/30 px-5 py-24 md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col items-center text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary mb-4">
                The Bouchra approach
              </span>
              <h2 className="max-w-2xl font-serif text-4xl leading-tight text-foreground md:text-5xl">
                The invisible work, made visible.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                From the kitchen to the guest rooms, your team deserves a system as thoughtful as the experience they create. Bouchra turns scattered upkeep into a shared rhythm.
              </p>
            </div>

            <div id="capabilities" className="mt-20 grid gap-8 md:grid-cols-3">
              {[
                [ClipboardList, "One clear view", "Know what needs attention before it becomes a disruption."],
                [ShieldCheck, "Built for trust", "Every update is clear, accountable, and easy to find."],
                [LifeBuoy, "Calm by design", "Less noise for your team. More presence for your guests."]
              ].map(([Icon, title, body], i) => (
                <div className="bg-background p-10 shadow-sm border border-border" key={i}>
                  {/* @ts-ignore */}
                  <Icon className="size-8 text-primary" />
                  <h3 className="mt-8 font-serif text-2xl text-foreground">{title as string}</h3>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">{body as string}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid Section */}
        <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3 flex flex-col items-start justify-center">
              <div className="flex items-center space-x-4 mb-6">
                <div className="h-px w-8 bg-primary"></div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                  Platform Features
                </span>
              </div>
              <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                A toolkit for excellence.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Everything your team needs to maintain the highest standards, all in one beautifully designed workspace.
              </p>
            </div>
            <div className="md:w-2/3 grid gap-8 sm:grid-cols-2">
              <div className="border border-border bg-background p-8 hover:border-primary/30 transition-colors">
                <Gauge className="size-8 text-primary mb-6" />
                <h4 className="font-serif text-xl text-foreground">Asset Management</h4>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Track lifecycles, maintenance history, and exact locations of every piece of equipment in the hotel.</p>
              </div>
              <div className="border border-border bg-background p-8 hover:border-primary/30 transition-colors">
                <Sparkles className="size-8 text-primary mb-6" />
                <h4 className="font-serif text-xl text-foreground">AI Diagnostics</h4>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Instant AI-powered troubleshooting steps for complex machinery, reducing downtime significantly.</p>
              </div>
              <div className="border border-border bg-background p-8 hover:border-primary/30 transition-colors">
                <ClipboardList className="size-8 text-primary mb-6" />
                <h4 className="font-serif text-xl text-foreground">Smart Inventory</h4>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Automated low-stock alerts and seamless tracking for spare parts and essential hotel supplies.</p>
              </div>
              <div className="border border-border bg-background p-8 hover:border-primary/30 transition-colors">
                <ShieldCheck className="size-8 text-primary mb-6" />
                <h4 className="font-serif text-xl text-foreground">Vendor Budgets</h4>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">Manage external contractors, track maintenance spending, and keep your operational budget in check.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="bg-secondary/30 px-5 py-32 md:px-10 border-y border-border">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <Sparkles className="size-10 text-primary mb-8" />
            <h3 className="font-serif text-3xl leading-relaxed text-foreground md:text-5xl md:leading-[1.4]">
              "Bouchra transformed our chaos into a symphony. For the first time, our staff isn't reacting to problems; they are anticipating them."
            </h3>
            <div className="mt-12 flex flex-col items-center">
              <span className="text-sm font-medium uppercase tracking-widest text-primary">Youssef Alaoui</span>
              <span className="mt-2 text-sm text-muted-foreground">Director of Operations, Hotel Bouchra</span>
            </div>
          </div>
        </section>

        {/* Contact/Report Section */}
        <section className="relative w-full h-[450px] bg-secondary/30 flex items-center mb-40">
          {/* Map Background */}
          <div className="absolute inset-0 w-full h-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108703.11195610815!2d-8.082071987515093!3d31.634608381861058!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d96179e51%3A0x5950b6534f87adb8!2sMarrakesh%2C%20Morocco!5e0!3m2!1sen!2sus!4v1716388421838!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          {/* Form Card */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
            <div className="w-full max-w-[400px] bg-background p-12 shadow-[0_20px_50px_rgba(0,0,0,0.1)] mt-48">
              <h3 className="font-serif text-3xl text-foreground">Report an Issue</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Help us keep our equipment in perfect condition.
              </p>

              <form className="mt-10 flex flex-col gap-6">
                <input
                  type="text"
                  placeholder="Equipment Name"
                  className="w-full border-b border-primary/40 bg-transparent px-0 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                />
                <input
                  type="text"
                  placeholder="Location (e.g., Room 101)"
                  className="w-full border-b border-primary/40 bg-transparent px-0 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                />
                <textarea
                  placeholder="Describe the issue"
                  rows={2}
                  className="w-full resize-none border-b border-primary/40 bg-transparent px-0 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none"
                ></textarea>

                <button
                  type="button"
                  className="mt-6 self-end bg-destructive px-8 py-4 text-xs font-medium uppercase tracking-widest text-destructive-foreground transition-colors hover:bg-destructive/90"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Analytics Section */}
        <section className="bg-secondary/30 px-5 py-32 md:px-10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-16 md:flex-row-reverse">
            <div className="md:w-1/2 flex flex-col items-start space-y-6">
              <div className="flex items-center space-x-4">
                <div className="h-px w-8 bg-primary"></div>
                <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
                  Data-Driven Decisions
                </span>
              </div>
              <h2 className="font-serif text-4xl leading-tight text-foreground md:text-5xl">
                Insights that drive excellence.
              </h2>
              <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
                Stop guessing. Our comprehensive analytics dashboard provides real-time visibility into maintenance costs, vendor performance, and asset longevity, empowering you to make smarter financial decisions.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center gap-3 text-sm text-foreground/80">
                  <div className="size-1.5 rounded-full bg-primary"></div> Cost Analysis & Budgeting
                </li>
                <li className="flex items-center gap-3 text-sm text-foreground/80">
                  <div className="size-1.5 rounded-full bg-primary"></div> Preventive vs Reactive Metrics
                </li>
                <li className="flex items-center gap-3 text-sm text-foreground/80">
                  <div className="size-1.5 rounded-full bg-primary"></div> Vendor SLA Tracking
                </li>
              </ul>
            </div>
            <div className="md:w-1/2 flex justify-center w-full">
              <div className="w-full max-w-lg bg-background p-8 md:p-12 shadow-sm border border-border flex flex-col justify-center">
                <h4 className="font-serif text-xl text-foreground mb-8">Quarterly Maintenance Costs</h4>
                <div className="flex items-end gap-2 sm:gap-4 h-48 border-b border-primary/30 pb-4">
                  {/* Mock Chart Bars */}
                  <div className="flex-1 bg-primary/20 hover:bg-primary/40 transition-colors h-[40%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/40 hover:bg-primary/60 transition-colors h-[70%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary/60 hover:bg-primary/80 transition-colors h-[50%] rounded-t-sm"></div>
                  <div className="flex-1 bg-primary transition-colors h-[100%] rounded-t-sm relative group">
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      Current: 45k
                    </div>
                  </div>
                </div>
                <div className="flex justify-between mt-4 text-xs font-medium uppercase tracking-widest text-muted-foreground/70">
                  <span>Q1</span>
                  <span>Q2</span>
                  <span>Q3</span>
                  <span>Q4</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-secondary/50 px-5 py-24 text-muted-foreground md:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4 md:gap-8">
          <div className="md:col-span-1">
            <Logo className="text-primary h-8 w-auto mb-6" />
            <p className="text-sm leading-relaxed max-w-xs">
              Hotel Bouchra provides a serene and sophisticated experience in the heart of Marrakech. Every detail curated for your ultimate comfort.
            </p>
          </div>

          <div>
            <h4 className="text-foreground font-serif text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-sm uppercase tracking-widest">
              <li><Link href="#" className="hover:text-primary transition-colors">Rooms & Suites</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Dining</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Spa & Wellness</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Experiences</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-serif text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li>123 Avenue Mohammed VI<br/>Marrakech 40000, Morocco</li>
              <li><a href="tel:+212524000000" className="hover:text-primary transition-colors">+212 5 24 00 00 00</a></li>
              <li><a href="mailto:info@hotelbouchra.com" className="hover:text-primary transition-colors">info@hotelbouchra.com</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-foreground font-serif text-lg mb-6">Newsletter</h4>
            <p className="text-sm leading-relaxed mb-4">
              Subscribe to receive exclusive offers and news.
            </p>
            <form className="flex border-b border-border pb-2">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-transparent w-full text-sm text-foreground placeholder-muted-foreground focus:outline-none"
              />
              <button type="button" className="text-primary uppercase tracking-widest text-xs font-medium hover:text-foreground transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mx-auto mt-24 max-w-7xl border-t border-border pt-8 flex flex-col items-center justify-between gap-4 text-xs uppercase tracking-widest md:flex-row">
          <span>© 2026 Hotel Bouchra. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
