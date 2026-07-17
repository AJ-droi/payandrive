import Link from "next/link";
import type { ReactNode } from "react";

import { footerColumns, whatsappHref } from "@/components/site-data";
import { Icon } from "@/components/site-icons";

export function SiteHeader({
  browseHref = "/vehicles",
  bookingHref = "/vehicles",
}: {
  browseHref?: string;
  bookingHref?: string;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-[rgba(247,244,238,0.82)] backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between">
        <Link href="/" className="font-display text-3xl font-semibold tracking-tight text-primary">
          PayanDrive
        </Link>

        <nav className="flex items-center gap-6 text-sm font-semibold text-foreground/75">
          <Link href={browseHref} className="hover:text-primary">
            Browse Cars
          </Link>
          <Link href={bookingHref} className="hover:text-primary">
            Booking Flow
          </Link>
          <Link href="#footer" className="hover:text-primary">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="footer" className="border-t border-white/25 bg-[rgba(255,253,248,0.82)] py-16">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.7fr_0.7fr_1fr]">
          <div>
            <Link href="/" className="font-display text-4xl font-semibold tracking-tight text-primary">
              PayanDrive
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-foreground/66">
              Redefining luxury mobility for the modern traveler with premium vehicles, reliable coordination, and thoughtful service.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-foreground">{column.title}</h3>
              <div className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <Link key={link.label} href={link.href} className="block text-sm text-foreground/66 hover:text-primary">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-foreground">Newsletter</h3>
            <p className="mt-4 text-sm leading-7 text-foreground/66">
              Join our list for exclusive travel offers, new fleet drops, and premium route updates.
            </p>
            <form className="mt-5 flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="min-w-0 flex-1 rounded-full border border-border-subtle bg-white px-4 py-3 text-sm text-foreground outline-none placeholder:text-foreground/40 focus:border-primary"
              />
              <button
                type="submit"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white hover:bg-primary-strong"
                aria-label="Subscribe"
              >
                <Icon name="send" className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-border-subtle pt-6 text-sm text-foreground/56">
          © 2024 PayanDrive. Premium Mobility Solutions.
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <Link
      href={whatsappHref}
      className="fixed right-4 bottom-4 z-50 inline-flex items-center gap-3 rounded-full bg-whatsapp px-5 py-4 text-sm font-bold tracking-[0.12em] text-white uppercase shadow-[0_20px_40px_rgba(37,211,102,0.28)] hover:-translate-y-0.5 sm:right-8 sm:bottom-8"
    >
      <Icon name="chat" className="h-5 w-5" />
      Chat on WhatsApp
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
}: {
  eyebrow: string;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
        <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 text-base leading-8 text-foreground/68">{description}</p>
      </div>

      {actionLabel && actionHref ? (
        <Link href={actionHref} className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-primary">
          {actionLabel}
          <Icon name="arrow-right" className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}

export function PageFrame({
  children,
  browseHref,
  bookingHref,
}: {
  children: ReactNode;
  browseHref?: string;
  bookingHref?: string;
}) {
  return (
    <div className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.28),_transparent_55%)]" />
      <SiteHeader browseHref={browseHref} bookingHref={bookingHref} />
      {children}
      <WhatsAppFab />
      <SiteFooter />
    </div>
  );
}
