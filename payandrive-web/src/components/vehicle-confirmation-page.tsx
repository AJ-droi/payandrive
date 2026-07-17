"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import {
  bookingSelectionsFromSearchParams,
  buildBookingQuery,
  calculateBookingSummary,
  customerDetailsFromSearchParams,
  formatDateRange,
  formatMoney,
} from "@/components/booking-utils";
import { buildVehicleWhatsAppHref } from "@/components/site-data";
import type { VehicleViewData } from "@/components/site-data";
import { Icon } from "@/components/site-icons";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export function VehicleConfirmationPage({ vehicle }: { vehicle: VehicleViewData }) {
  const searchParams = useSearchParams();
  const selections = bookingSelectionsFromSearchParams(searchParams);
  const details = customerDetailsFromSearchParams(searchParams);
  const bookingSummary = calculateBookingSummary(vehicle.price, selections);
  const confirmationId = `PD-${vehicle.slug.slice(0, 3).toUpperCase()}-${selections.pickupDate.replaceAll("-", "").slice(2) || "0000"}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader browseHref="/vehicles" bookingHref="/vehicles" />

      <main className="mx-auto flex max-w-2xl flex-col items-center px-4 pt-10 pb-12">
        <div className="mb-6 w-full">
          <Link
            href={`/vehicles/${vehicle.slug}/payment?${buildBookingQuery(selections, details)}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Icon name="arrow-back" className="h-4 w-4" />
            Back to payment
          </Link>
        </div>
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
            <Icon name="check-circle" className="h-12 w-12 text-success" />
          </div>
          <h2 className="mb-1 text-[32px] leading-[1.2] font-semibold text-primary md:text-[40px]">
            Booking Confirmed!
          </h2>
          <p className="text-base text-on-surface-variant">
            {details.fullName ? `${details.fullName}, your ride is reserved.` : "Your ride is reserved."}
          </p>
          <div className="mt-4 rounded-full bg-primary-container px-4 py-1">
            <span className="text-sm font-semibold text-on-primary-container">
              ID: {confirmationId}
            </span>
          </div>
        </div>

        <div className="mb-8 w-full rounded-xl border border-outline-variant/30 bg-white p-6 shadow-lg">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-16 w-24 overflow-hidden rounded-lg bg-surface-container">
              <Image
                src={vehicle.heroImage}
                alt={vehicle.alt}
                width={192}
                height={128}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold">{vehicle.title}</h3>
              <p className="text-sm text-on-surface-variant">{vehicle.subtitle}</p>
            </div>
          </div>

          <div className="space-y-4 border-t border-outline-variant pt-6">
            <InfoRow icon="calendar-today" label="DATES" value={formatDateRange(selections.pickupDate, selections.returnDate)} />
            <InfoRow icon="location" label="PICKUP LOCATION" value={selections.pickupLocation} />
            <InfoRow icon="receipt" label="TOTAL PAID" value={formatMoney(bookingSummary.total)} />
          </div>
        </div>

        <div className="mb-8 grid w-full grid-cols-1 gap-4">
          <button className="flex items-center justify-center gap-3 rounded-lg bg-primary py-4 text-xl font-semibold text-white shadow-md transition-all hover:bg-primary-strong active:scale-95">
            <Icon name="calendar-add" className="h-5 w-5" />
            Add to Calendar
          </button>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 rounded-lg border border-outline-variant bg-surface py-4 text-sm font-semibold text-primary transition-all hover:bg-surface-container active:scale-95">
              <Icon name="receipt" className="h-5 w-5" />
              Receipt
            </button>
            <Link
              href="/vehicles"
              className="flex items-center justify-center gap-3 rounded-lg border border-outline-variant bg-surface py-4 text-sm font-semibold text-primary transition-all hover:bg-surface-container active:scale-95"
            >
              <Icon name="car" className="h-5 w-5" />
              Browse Fleet
            </Link>
          </div>
        </div>

        <div className="w-full rounded-xl bg-surface-container-low p-6 text-center">
          <h4 className="mb-1 text-xl font-semibold">Need Help?</h4>
          <p className="mb-6 text-sm text-on-surface-variant">
            Our concierge team is available 24/7 for pickup changes, verification help, and live support.
          </p>
          <Link
            href={buildVehicleWhatsAppHref(vehicle.name)}
            className="inline-flex items-center justify-center gap-3 rounded-full bg-whatsapp px-6 py-4 text-xl font-semibold text-white transition-transform active:scale-95"
          >
            <Icon name="chat-bubble" className="h-5 w-5" />
            Chat with Support
          </Link>
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-on-surface-variant">
            A confirmation email with the rental summary and pickup instructions has been prepared for {details.emailAddress || "your inbox"}.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: "calendar-today" | "location" | "receipt";
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <Icon name={icon} className="mt-1 h-5 w-5 text-primary" />
      <div>
        <p className="text-sm font-semibold text-on-surface-variant">{label}</p>
        <p className="text-base">{value}</p>
      </div>
    </div>
  );
}
