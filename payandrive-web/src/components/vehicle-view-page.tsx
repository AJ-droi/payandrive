"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import {
  bookingSelectionsFromSearchParams,
  buildBookingQuery,
  defaultBookingSelections,
  formatDateRange,
} from "@/components/booking-utils";
import { buildVehicleWhatsAppHref } from "@/components/site-data";
import type { VehicleViewData, VehicleViewTab } from "@/components/site-data";
import { Icon } from "@/components/site-icons";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export function VehicleViewPage({ vehicle }: { vehicle: VehicleViewData }) {
  const [activeTab, setActiveTab] = useState<VehicleViewTab>("overview");
  const [activeImage, setActiveImage] = useState(0);
  const searchParams = useSearchParams();
  const initialSelections = bookingSelectionsFromSearchParams(searchParams);
  const [pickupLocation, setPickupLocation] = useState(
    initialSelections.pickupLocation || defaultBookingSelections.pickupLocation,
  );
  const [pickupDate, setPickupDate] = useState(initialSelections.pickupDate);
  const [returnDate, setReturnDate] = useState(initialSelections.returnDate);

  const bookingHref = `/vehicles/${vehicle.slug}/booking?${buildBookingQuery({
    ...defaultBookingSelections,
    ...initialSelections,
    pickupLocation,
    pickupDate,
    returnDate,
  })}`;

  return (
    <div className="min-h-screen bg-surface text-foreground">
      <SiteHeader browseHref="/vehicles" bookingHref={bookingHref} />

      <main className="pb-16">
        <section className="mx-auto max-w-[1200px] px-4 pt-8">
          <div className="relative mx-auto aspect-[16/10] max-w-5xl overflow-hidden rounded-[2rem] bg-surface-container-high shadow-[0_24px_70px_rgba(20,35,44,0.14)]">
            <Image
              src={vehicle.gallery[activeImage]}
              alt={vehicle.alt}
              fill
              priority
              sizes="(min-width: 1280px) 960px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 32px)"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/6" />

            <div className="absolute top-4 right-4 flex gap-2">
              <Link
                href={buildVehicleWhatsAppHref(vehicle.name)}
                className="rounded-full bg-surface/80 p-2 shadow-sm backdrop-blur-sm"
                aria-label="Share vehicle"
              >
                <Icon name="share" className="h-6 w-6 text-foreground" />
              </Link>
              <button
                type="button"
                className="rounded-full bg-surface/80 p-2 shadow-sm backdrop-blur-sm"
                aria-label="Save vehicle"
              >
                <Icon name="heart" className="h-6 w-6 text-foreground" />
              </button>
            </div>

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1 rounded-full bg-black/20 px-3 py-1 backdrop-blur-md">
              {vehicle.gallery.map((_, index) => (
                <button
                  key={`${vehicle.slug}-gallery-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`h-2 w-2 rounded-full ${
                    index === activeImage ? "bg-white" : "bg-white/40"
                  }`}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 px-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <span
                  className={`rounded-full px-2 py-[2px] text-[10px] font-bold uppercase tracking-wider ${vehicle.badgeClassName}`}
                >
                  {vehicle.badge}
                </span>
                <div className="flex items-center text-accent">
                  <Icon name="star" className="h-4 w-4 fill-current" />
                  <span className="ml-1 text-sm font-semibold text-foreground">
                    {vehicle.rating}{" "}
                    <span className="font-normal text-on-surface-variant">({vehicle.reviewCount})</span>
                  </span>
                </div>
              </div>
              <h2 className="text-xl font-semibold text-foreground">{vehicle.title}</h2>
            </div>
            <div className="text-right">
              <span className="text-2xl font-semibold text-primary">{vehicle.price}</span>
              <p className="text-sm text-on-surface-variant">/day</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            {vehicle.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center gap-3 rounded-lg bg-surface-container-low p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow-sm">
                  <Icon name={spec.icon} className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-on-surface-variant">{spec.label}</p>
                  <p className="text-base font-semibold">{spec.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 border-b border-outline-variant/30 bg-surface">
          <div className="no-scrollbar flex gap-6 overflow-x-auto px-4">
            {vehicle.tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`relative py-4 text-sm font-semibold whitespace-nowrap ${
                  activeTab === tab.key ? "text-primary" : "text-on-surface-variant"
                }`}
              >
                {tab.label}
                {activeTab === tab.key ? (
                  <span className="absolute bottom-0 left-0 h-[2px] w-full bg-primary" />
                ) : null}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-6 px-4">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-on-surface-variant">
            Experience
          </h3>
          <p className="text-base leading-relaxed text-on-surface-variant">{vehicle.experience}</p>

          <div className="mt-5 space-y-3">
            {vehicle.tabContent[activeTab].map((item) => (
              <div
                key={item}
                className="rounded-lg bg-surface-container-low p-4 text-sm leading-6 text-on-surface-variant"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 px-4">
          <div className="flex items-center justify-between rounded-xl bg-surface-container p-4">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 overflow-hidden rounded-full">
                <Image
                  src={vehicle.host.image}
                  alt={vehicle.host.alt}
                  width={48}
                  height={48}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{vehicle.host.name}</p>
                <p className="text-sm italic text-on-surface-variant">{vehicle.host.meta}</p>
              </div>
            </div>
            <Link href={buildVehicleWhatsAppHref(vehicle.name)} className="text-sm font-semibold text-primary">
              Contact
            </Link>
          </div>
        </section>
      </main>

      <section className="mx-auto mt-10 max-w-[1440px] px-4 pb-16">
        <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm">
          <h3 className="text-2xl font-semibold text-foreground">Start your booking</h3>
          <p className="mt-2 text-sm text-on-surface-variant">
            Choose your dates and pickup point, then continue to the booking form.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-on-surface-variant">Pickup Date</span>
              <input
                type="date"
                value={pickupDate}
                onChange={(event) => setPickupDate(event.target.value)}
                className="h-12 w-full rounded-lg border border-border-subtle bg-surface-container-low px-4 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-on-surface-variant">Return Date</span>
              <input
                type="date"
                value={returnDate}
                onChange={(event) => setReturnDate(event.target.value)}
                className="h-12 w-full rounded-lg border border-border-subtle bg-surface-container-low px-4 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-on-surface-variant">Pickup Location</span>
              <input
                type="text"
                value={pickupLocation}
                onChange={(event) => setPickupLocation(event.target.value)}
                placeholder="Airport, hotel, or city hub"
                className="h-12 w-full rounded-lg border border-border-subtle bg-surface-container-low px-4 text-sm outline-none focus:border-primary"
              />
            </label>
          </div>
          <div className="mt-6 flex flex-col gap-4 border-t border-border-subtle pt-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-on-surface-variant">Estimated total</p>
              <p className="mt-1 text-2xl font-semibold text-foreground">{vehicle.booking.estimatedTotal}</p>
              <p className="text-sm text-on-surface-variant">{formatDateRange(pickupDate, returnDate)}</p>
            </div>
            <Link
              href={bookingHref}
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-sm font-semibold text-white hover:bg-primary-strong"
            >
              Reserve Vehicle
            </Link>
          </div>
        </div>
      </section>

      <Link
        href={buildVehicleWhatsAppHref(vehicle.name)}
        className="fixed right-6 bottom-6 z-50 inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-white shadow-lg transition-transform active:scale-90"
      >
        <Icon name="chat" className="h-5 w-5" />
        <span className="text-sm font-semibold">Chat on WhatsApp</span>
      </Link>
      <SiteFooter />
    </div>
  );
}
