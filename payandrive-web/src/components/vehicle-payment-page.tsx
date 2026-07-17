"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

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

type PaymentMethod = "paystack" | "flutterwave" | "bank";

const paymentMethods: {
  id: PaymentMethod;
  title: string;
  description: string;
  icon: "wallet" | "bank";
  iconClassName: string;
}[] = [
  {
    id: "paystack",
    title: "Paystack",
    description: "Cards, bank, USSD and QR",
    icon: "wallet",
    iconClassName: "text-primary",
  },
  {
    id: "flutterwave",
    title: "Flutterwave",
    description: "Global payments gateway",
    icon: "wallet",
    iconClassName: "text-accent",
  },
  {
    id: "bank",
    title: "Bank Transfer",
    description: "Direct transfer with manual verification",
    icon: "bank",
    iconClassName: "text-success",
  },
];

export function VehiclePaymentPage({ vehicle }: { vehicle: VehicleViewData }) {
  const searchParams = useSearchParams();
  const selections = bookingSelectionsFromSearchParams(searchParams);
  const details = customerDetailsFromSearchParams(searchParams);
  const bookingSummary = calculateBookingSummary(vehicle.price, selections);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("paystack");
  const confirmationHref = `/vehicles/${vehicle.slug}/confirmation?${buildBookingQuery(selections, details)}`;

  const amountBreakdown = [
    {
      label: `Rental (${formatMoney(bookingSummary.baseDailyRate)} x ${bookingSummary.rentalDays} days)`,
      value: formatMoney(bookingSummary.rentalCost),
    },
    { label: "Premium Extras", value: formatMoney(bookingSummary.extrasCost) },
    { label: "Driver Service", value: formatMoney(bookingSummary.chauffeurCost) },
    { label: "Service Fee", value: formatMoney(bookingSummary.serviceFee) },
    { label: "Airport Tax", value: formatMoney(bookingSummary.airportTax) },
  ].filter((line) => line.value !== formatMoney(0));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader browseHref="/vehicles" bookingHref={confirmationHref} />

      <main className="mx-auto mt-6 max-w-7xl px-4 md:px-8">
        <div className="mb-6">
          <Link
            href={`/vehicles/${vehicle.slug}/details?${buildBookingQuery(selections, details)}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Icon name="arrow-back" className="h-4 w-4" />
            Back to customer details
          </Link>
        </div>
        <nav aria-label="Progress" className="mb-8">
          <div className="hidden items-center justify-center space-x-12 md:flex">
            <ProgressPill label="Vehicle Selection" status="done" />
            <ProgressDivider />
            <ProgressPill label="Trip Details" status="done" />
            <ProgressDivider />
            <ProgressPill label="Verification" status="done" />
            <ProgressDivider />
            <ProgressPill label="Payment" status="active" step="4" />
          </div>
        </nav>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="rounded-xl bg-surface-container-lowest p-6 shadow-md">
              <h2 className="mb-6 text-2xl font-semibold">Booking Summary</h2>
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="aspect-[3/2] w-full overflow-hidden rounded-lg md:w-1/3">
                  <Image
                    src={vehicle.heroImage}
                    alt={vehicle.alt}
                    width={480}
                    height={320}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold">{vehicle.title}</h3>
                    <p className="text-sm text-on-surface-variant">{vehicle.subtitle}</p>
                  </div>
                  <div className="grid gap-3">
                    <div className="flex items-center text-on-surface-variant">
                      <Icon name="calendar-today" className="mr-3 h-5 w-5" />
                      <span className="text-base">
                        {formatDateRange(selections.pickupDate, selections.returnDate)} ({bookingSummary.rentalDays} days)
                      </span>
                    </div>
                    <div className="flex items-center text-on-surface-variant">
                      <Icon name="location" className="mr-3 h-5 w-5" />
                      <span className="text-base">{selections.pickupLocation}</span>
                    </div>
                    <div className="flex items-center text-on-surface-variant">
                      <Icon name="person" className="mr-3 h-5 w-5" />
                      <span className="text-base">{details.fullName || "Guest details pending"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-6 text-2xl font-semibold">Payment Method</h2>
              <div className="space-y-4">
                {paymentMethods.map((method) => {
                  const selected = paymentMethod === method.id;

                  return (
                    <label key={method.id} className="block cursor-pointer group">
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={selected}
                        onChange={() => setPaymentMethod(method.id)}
                        className="hidden"
                      />
                      <div
                        className={`flex items-center justify-between rounded-xl bg-surface-container-lowest p-6 shadow-md transition-all hover:bg-surface-container-low ${
                          selected ? "border-2 border-primary" : "border-2 border-transparent"
                        }`}
                      >
                        <div className="flex items-center">
                          <div className="mr-4 flex h-12 w-12 items-center justify-center rounded-lg bg-surface-container">
                            <Icon name={method.icon} className={`h-8 w-8 ${method.iconClassName}`} />
                          </div>
                          <div>
                            <p className="text-xl font-semibold">{method.title}</p>
                            <p className="text-sm text-on-surface-variant">{method.description}</p>
                          </div>
                        </div>
                        <div
                          className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                            selected
                              ? "border-primary bg-primary"
                              : "border-outline group-hover:border-primary"
                          }`}
                        >
                          {selected ? <div className="h-2 w-2 rounded-full bg-white" /> : null}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="space-y-6 lg:sticky lg:top-24">
              <section className="rounded-xl bg-surface-container-lowest p-6 shadow-md">
                <h2 className="mb-6 text-2xl font-semibold">Total Amount</h2>
                <div className="space-y-4">
                  {amountBreakdown.map((line) => (
                    <SummaryLine key={line.label} label={line.label} value={line.value} />
                  ))}
                  <hr className="my-4 border-outline-variant" />
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-semibold">Total to Pay</span>
                    <span className="text-2xl font-semibold text-primary">{formatMoney(bookingSummary.total)}</span>
                  </div>
                </div>

                <div className="mt-8 flex items-center rounded-lg bg-surface-container-low p-4 text-on-surface-variant">
                  <Icon name="verified-user" className="mr-3 h-5 w-5 text-success" />
                  <p className="text-xs">
                    Secure encrypted transaction powered by 256-bit SSL technology.
                  </p>
                </div>
              </section>

              <div className="grid grid-cols-2 gap-4">
                <TrustCard icon="history" label="24/7 Support" />
                <TrustCard icon="cancel" label="Free Cancellation" />
              </div>
            </div>
          </aside>
        </div>
      </main>

      <section className="mx-auto max-w-7xl px-4 pb-16 md:px-8">
        <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-on-surface-variant">Total</span>
              <span className="text-2xl font-semibold text-foreground">{formatMoney(bookingSummary.total)}</span>
            </div>
            <Link
              href={confirmationHref}
              className="inline-flex items-center justify-center rounded-full bg-primary px-10 py-4 text-sm font-semibold text-white hover:bg-primary-strong"
            >
              Complete Payment
              <Icon name="arrow-forward" className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <Link
        href={buildVehicleWhatsAppHref(vehicle.name)}
        className="fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-2xl transition-all hover:scale-110 active:scale-90"
      >
        <Icon name="chat" className="h-8 w-8" />
      </Link>
      <SiteFooter />
    </div>
  );
}

function ProgressPill({
  label,
  status,
  step,
}: {
  label: string;
  status: "done" | "active";
  step?: string;
}) {
  return (
    <div className={`flex items-center ${status === "done" ? "text-success" : "text-primary"}`}>
      {status === "done" ? (
        <Icon name="check-circle" className="mr-2 h-5 w-5" />
      ) : (
        <span className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
          {step}
        </span>
      )}
      <span className="text-sm font-semibold">{label}</span>
    </div>
  );
}

function ProgressDivider() {
  return <div className="h-px w-16 bg-outline-variant" />;
}

function SummaryLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-on-surface-variant">{label}</span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}

function TrustCard({
  icon,
  label,
}: {
  icon: "history" | "cancel";
  label: string;
}) {
  return (
    <div className="rounded-xl bg-surface-container-lowest p-4 text-center shadow-md">
      <Icon name={icon} className="mx-auto h-6 w-6 text-primary" />
      <p className="mt-2 text-sm font-semibold text-foreground">{label}</p>
    </div>
  );
}
