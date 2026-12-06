import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Facebook, Instagram, MapPin, Menu, Phone, X } from "lucide-react";

import calmPup from "@/assets/calm-pup.jpg";
import { Button } from "@/components/ui/button";
import { business } from "@/data/business";
import { cn } from "@/lib/utils";

const pageLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
] as const;

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <Link to="/" aria-label="Dandy Puppies home" className="inline-flex items-center gap-3">
      <svg aria-hidden="true" viewBox="0 0 64 64" className="h-12 w-12 shrink-0">
        <rect x="2" y="2" width="60" height="60" rx="19" className={light ? "fill-sand" : "fill-ink"} />
        <path d="M16 23c-5-8-3-14 3-14 5 0 10 5 11 11h5c1-6 6-11 11-11 6 0 8 6 3 14 2 3 3 7 3 12 0 11-8 17-21 17S13 46 13 35c0-5 1-9 3-12Z" className={light ? "fill-ink" : "fill-sand"} />
        <ellipse cx="25" cy="32" rx="2" ry="2.5" className={light ? "fill-sand" : "fill-ink"} />
        <ellipse cx="39" cy="32" rx="2" ry="2.5" className={light ? "fill-sand" : "fill-ink"} />
        <path d="M28 39c2-3 6-3 8 0l-4 4-4-4Z" className="fill-coastal-blue" />
        <path d="M25 47l7-4 7 4-7 6-7-6Z" className="fill-amber" />
      </svg>
      {!compact && (
        <span className={cn("block leading-none", light ? "text-sand" : "text-ink")}>
          <span className="block font-display text-xl font-bold">Dandy Puppies</span>
          <span className="mt-1 block text-[9px] font-bold uppercase tracking-[0.12em]">
            Pet grooming & dog sitting
          </span>
        </span>
      )}
    </Link>
  );
}

export function SafeImage({
  src,
  alt,
  className,
  imageClassName,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-sky-mist", className)}>
      {!loaded && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-sky-mist" />}
      <img
        src={failed ? calmPup : src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn("relative h-full w-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0", imageClassName)}
      />
    </div>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink/90 bg-sand/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-5 md:px-8">
        <Logo />
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {pageLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "nav-link nav-link-active" }}
              className="nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Button asChild className="pill-button bg-coastal-blue text-sand hover:bg-coastal-blue/90">
            <a href={`tel:${business.phoneLink}`}><Phone aria-hidden="true" /> Call now</a>
          </Button>
        </div>
        <Button
          variant="outline"
          size="icon"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="border-2 border-ink bg-sand text-ink lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X /> : <Menu />}
        </Button>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t-2 border-ink bg-sand px-5 py-5 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {pageLinks.map((item) => (
              <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 font-semibold text-ink hover:bg-sky-mist">
                {item.label}
              </Link>
            ))}
            <Button asChild className="pill-button mt-2 bg-coastal-blue text-sand hover:bg-coastal-blue/90">
              <a href={`tel:${business.phoneLink}`}><Phone aria-hidden="true" /> Call now</a>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-ink text-sand">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-10 pt-16 md:grid-cols-[1.3fr_0.8fr_1fr] md:px-8 md:pt-20">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-7 text-sand/75">{business.tagline}</p>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold">Explore</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-sand/80">
            {pageLinks.map((item) => <Link key={item.to} to={item.to} className="hover:text-amber">{item.label}</Link>)}
          </div>
        </div>
        <div>
          <h2 className="font-display text-lg font-bold">Say hello</h2>
          <a className="mt-4 flex items-center gap-3 text-sm hover:text-amber" href={`tel:${business.phoneLink}`}><Phone className="h-4 w-4" />{business.phone}</a>
          <p className="mt-3 flex items-start gap-3 text-sm leading-6 text-sand/80"><MapPin className="mt-1 h-4 w-4 shrink-0" />{business.address}</p>
          <div className="mt-5 flex gap-3">
            <a aria-label="Dandy Puppies on Instagram" href={business.instagram} target="_blank" rel="noreferrer" className="social-icon"><Instagram /></a>
            <a aria-label="Dandy Puppies on Facebook" href={business.facebook} target="_blank" rel="noreferrer" className="social-icon"><Facebook /></a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-sand/20 px-5 py-5 text-xs text-sand/60 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Dandy Puppies</p>
        <p>Groomed with care. Styled with attitude.</p>
      </div>
      <a href={`tel:${business.phoneLink}`} aria-label="Call Dandy Puppies" className="fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-amber text-ink shadow-md md:hidden"><Phone /></a>
    </footer>
  );
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-sand text-body">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={cn("mb-9 max-w-2xl", centered && "mx-auto text-center")}>
      {eyebrow && <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-coastal-blue">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-body/80">{description}</p>}
    </div>
  );
}

export function DandyCTA({
  title = "Ready for a dandy makeover?",
  description = "Call Olivia to talk through grooming or dog sitting for your pup.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-ink px-5 py-16 text-sand md:px-8 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.16em] text-amber">Dandy Puppies · Kurnell / Gymea</p>
          <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-sand/75">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild className="pill-button bg-amber text-ink hover:bg-amber/90"><a href={`tel:${business.phoneLink}`}><Phone /> Call Olivia</a></Button>
          <Button asChild variant="outline" className="pill-button border-sand text-sand hover:bg-sand hover:text-ink"><a href={business.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight /></a></Button>
        </div>
      </div>
    </section>
  );
}