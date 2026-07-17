import Image from "next/image";
import Link from "next/link";

import {
  benefits,
  fleetCards,
  steps,
  testimonials,
  whatsappHref,
} from "@/components/site-data";
import { Icon } from "@/components/site-icons";
import type { IconName } from "@/components/site-icons";
import { PageFrame, SectionHeading } from "@/components/site-shell";

export function LandingPage() {
  return (
    <PageFrame browseHref="/vehicles" bookingHref="/vehicles">
      <main>
        <section className="section-shell relative pt-10 pb-20 md:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="animate-fade-up">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-sm font-semibold tracking-[0.18em] text-primary uppercase shadow-sm">
                <span className="h-2 w-2 rounded-full bg-accent" />
                Premium Mobility Solutions
              </div>

              <h1 className="font-display max-w-3xl text-5xl leading-none font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                Rent premium cars in minutes with a concierge-grade experience.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/75 sm:text-xl">
                Choose your vehicle, reserve online, or complete your booking through WhatsApp with a support team that moves as fast as you do.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/vehicles"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold tracking-[0.14em] text-white uppercase shadow-[0_18px_40px_rgba(14,53,89,0.24)] hover:-translate-y-0.5 hover:bg-primary-strong"
                >
                  Book Now
                </Link>
                <Link
                  href={whatsappHref}
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 bg-white/75 px-8 py-4 text-sm font-bold tracking-[0.14em] text-foreground uppercase shadow-sm hover:-translate-y-0.5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-whatsapp/15 text-whatsapp">
                    <Icon name="chat" className="h-4 w-4" />
                  </span>
                  Chat on WhatsApp
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-foreground/72">
                <Stat value="250+" label="curated rentals" />
                <Stat value="24/7" label="concierge support" />
                <Stat value="4.9/5" label="guest satisfaction" />
              </div>
            </div>

            <div className="animate-fade-up-delay relative">
              <div className="hero-ring glass-panel relative overflow-hidden rounded-[2rem] border border-white/35 p-4 shadow-[0_30px_70px_rgba(20,35,44,0.18)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPECPX1C7YabJ6Gzgqgw3qOo9ZCJLt7grSfLRKaHirLekbBSTLjJ9DnmhuKkxrCGk4Xsf_wDqaiJti3r1UJJEwSX0UkDMDJdRJ7bXdjZ6KnQh8atDQyBObRLbA-Xsnbz3NAknFEUq2ao4rE_1QXKu183NVnxcQftdC0TEHQNIqsMbWlVjJSVTcccfOa933zQp4Wo-g1SwwbMOc55Q8wSE7ebhg03-wKHe43VBSm4D5x9ZUnM-Jr1zyVdaYe_Br45_Cvaua03ous94"
                    alt="Luxury silver sedan parked on an elegant city street at sunset."
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13263c]/55 via-transparent to-white/10" />
                </div>

                <div className="absolute right-8 bottom-8 left-8 glass-panel rounded-[1.5rem] border border-white/40 p-5 shadow-lg">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Fast Reservations</p>
                  <div className="mt-3 flex items-end justify-between gap-6">
                    <div>
                      <p className="font-display text-3xl font-semibold text-foreground">Airport to city, sorted.</p>
                      <p className="mt-2 max-w-xs text-sm leading-6 text-foreground/68">
                        Designed for executives, families, and travelers who care about time, comfort, and polish.
                      </p>
                    </div>
                    <div className="hidden rounded-full bg-white px-4 py-3 text-sm font-bold text-primary shadow-sm sm:block">
                      10 min response
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="search" className="section-shell relative -mt-6 pb-8">
          <div className="glass-panel rounded-[2rem] border border-white/45 p-6 shadow-[0_26px_65px_rgba(18,31,48,0.12)] md:p-8">
            <div className="grid gap-5 md:grid-cols-[1.35fr_1fr_1fr]">
              <Field label="Pickup Location" icon="location" placeholder="City or airport" type="text" />
              <Field label="Pickup Date" placeholder="" type="date" />
              <Field label="Return Date" placeholder="" type="date" />
            </div>
            <div className="mt-5 flex justify-end">
              <Link
                href="/vehicles"
                className="inline-flex w-full items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-bold tracking-[0.14em] text-white uppercase shadow-[0_16px_36px_rgba(14,53,89,0.22)] hover:bg-primary-strong md:w-auto"
              >
                Search Vehicles
              </Link>
            </div>
          </div>
        </section>

        <section id="fleet" className="section-space">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Our Fleet"
              title="Featured vehicles built for polished arrivals."
              description="Choose from high-comfort city rides, statement-making executive options, and flexible family rentals."
              actionLabel="View all vehicles"
              actionHref="/vehicles"
            />

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {fleetCards.slice(0, 2).map((vehicle) => (
                <article
                  key={vehicle.slug}
                  className="group overflow-hidden rounded-[2rem] border border-border-subtle bg-white shadow-[0_24px_60px_rgba(20,35,44,0.08)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={vehicle.image}
                      alt={vehicle.alt}
                      fill
                      sizes="(min-width: 1024px) 36vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                    <div className="absolute right-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/88 px-3 py-2 text-sm font-semibold text-foreground shadow-sm backdrop-blur">
                      <Icon name="star" className="h-4 w-4 text-accent" />
                      {vehicle.rating}
                    </div>
                    <div className="absolute bottom-5 left-5 rounded-full bg-black/40 px-3 py-2 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur">
                      {vehicle.badge}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <h3 className="font-display text-3xl font-semibold text-foreground">{vehicle.name}</h3>
                        <p className="mt-2 text-sm leading-6 text-foreground/68">{vehicle.summary}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-3xl font-bold text-primary">{vehicle.price}</p>
                        <p className="text-sm text-foreground/56">per day</p>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-3 border-y border-border-subtle py-5 sm:grid-cols-3">
                      {vehicle.details.map((detail) => (
                        <VehicleDetail key={detail.label} icon={detail.icon} label={detail.label} />
                      ))}
                    </div>

                    <Link
                      href="/vehicles"
                      className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-primary px-5 py-3 text-sm font-bold tracking-[0.12em] text-primary uppercase hover:bg-primary hover:text-white"
                    >
                      View Details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space bg-[linear-gradient(180deg,rgba(255,255,255,0.32),rgba(241,236,227,0.84))]">
          <div className="section-shell">
            <SectionHeading
              eyebrow="Why PayanDrive"
              title="A premium rental experience without the usual friction."
              description="We paired the trust of a vetted fleet with the speed of a modern booking flow and real human support."
            />

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {benefits.map((benefit) => (
                <article
                  key={benefit.title}
                  className="rounded-[1.75rem] border border-white/45 bg-white/80 p-7 shadow-[0_18px_45px_rgba(22,32,47,0.06)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                    <Icon name={benefit.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-foreground">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-foreground/68">{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="section-shell">
            <SectionHeading
              eyebrow="How It Works"
              title="Simple from first click to final handoff."
              description="The process stays clear and fast so your attention can stay on the trip itself."
            />

            <div className="relative mt-12 grid gap-8 lg:grid-cols-3">
              <div className="absolute top-7 left-[16%] right-[16%] hidden h-px bg-border-subtle lg:block" />
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="relative rounded-[1.75rem] border border-border-subtle bg-white/78 p-8 shadow-[0_18px_45px_rgba(22,32,47,0.05)]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-bold text-white shadow-lg">
                    {step.number}
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-foreground">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-foreground/68">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space bg-[linear-gradient(180deg,rgba(23,75,120,0.08),rgba(255,255,255,0.2))]">
          <div className="section-shell">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Trusted By High-Intent Travelers</p>
              <h2 className="font-display mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Guests remember the calm, not the logistics.
              </h2>
              <div className="mt-5 flex justify-center gap-2 text-accent">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Icon key={index} name="star" className="h-5 w-5 fill-current" />
                ))}
              </div>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <article
                  key={testimonial.name}
                  className={`glass-panel rounded-[1.75rem] border border-white/45 p-7 shadow-[0_18px_45px_rgba(20,35,44,0.08)] ${
                    index === 1 ? "lg:-translate-y-3" : ""
                  }`}
                >
                  <p className="text-base leading-8 text-foreground/78">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-sm font-bold text-primary">
                      {testimonial.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-foreground/58">{testimonial.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageFrame>
  );
}

function Field({
  label,
  icon,
  placeholder,
  type,
}: {
  label: string;
  icon?: "location";
  placeholder: string;
  type: "text" | "date";
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-foreground/68">{label}</span>
      <span className="relative block">
        {icon ? (
          <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-outline">
            <Icon name={icon} className="h-5 w-5" />
          </span>
        ) : null}
        <input
          type={type}
          placeholder={placeholder}
          className={`h-14 w-full rounded-full border border-border-subtle bg-white px-4 text-sm text-foreground outline-none placeholder:text-foreground/38 focus:border-primary ${
            icon ? "pl-12" : ""
          }`}
        />
      </span>
    </label>
  );
}

function VehicleDetail({ icon, label }: { icon: IconName; label: string }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full bg-surface-muted px-4 py-3 text-sm text-foreground/72">
      <Icon name={icon} className="h-4 w-4 text-primary" />
      {label}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-semibold text-primary">{value}</div>
      <div className="text-sm uppercase tracking-[0.14em] text-foreground/56">{label}</div>
    </div>
  );
}
