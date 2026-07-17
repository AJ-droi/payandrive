"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import {
  bookingSelectionsFromSearchParams,
  buildBookingQuery,
  calculateBookingSummary,
  defaultBookingSelections,
  extraOptions,
  formatMoney,
  isBookingSelectionValid,
} from "@/components/booking-utils";
import { buildVehicleWhatsAppHref } from "@/components/site-data";
import type { VehicleViewData } from "@/components/site-data";
import { Icon } from "@/components/site-icons";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export function VehicleBookingPage({ vehicle }: { vehicle: VehicleViewData }) {
  const searchParams = useSearchParams();
  const initialSelections = bookingSelectionsFromSearchParams(searchParams);
  const [pickupLocation, setPickupLocation] = useState(
    initialSelections.pickupLocation || defaultBookingSelections.pickupLocation,
  );
  const [pickupDate, setPickupDate] = useState(initialSelections.pickupDate);
  const [pickupTime, setPickupTime] = useState(initialSelections.pickupTime);
  const [returnDate, setReturnDate] = useState(initialSelections.returnDate);
  const [returnTime, setReturnTime] = useState(initialSelections.returnTime);
  const [driverRequired, setDriverRequired] = useState(initialSelections.driverRequired);
  const [selectedExtras, setSelectedExtras] = useState<string[]>(initialSelections.selectedExtras);

  const selections = {
    pickupLocation,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    driverRequired,
    selectedExtras,
  };
  const bookingSummary = calculateBookingSummary(vehicle.price, selections);
  const isValid = isBookingSelectionValid(selections);
  const detailsHref = `/vehicles/${vehicle.slug}/details?${buildBookingQuery(selections)}`;

  const toggleExtra = (extraId: string) => {
    setSelectedExtras((current) =>
      current.includes(extraId)
        ? current.filter((id) => id !== extraId)
        : [...current, extraId],
    );
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-foreground antialiased">
      <SiteHeader browseHref="/vehicles" bookingHref={detailsHref} />

      <main className="mx-auto w-full max-w-[1440px] px-4 py-6">
        <div className="mb-6">
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Icon name="arrow-back" className="h-4 w-4" />
            Back to vehicle details
          </Link>
        </div>
        <section className="mb-8">
          <div className="relative flex items-center justify-between px-2">
            <div className="absolute top-1/2 left-0 -z-10 h-[2px] w-full -translate-y-1/2 bg-surface-container-high" />

            <StepperStep label="Vehicle" status="done" step="1" />
            <StepperStep label="Booking" status="active" step="2" />
            <StepperStep label="Details" status="upcoming" step="3" />
            <StepperStep label="Payment" status="upcoming" step="4" />
          </div>
        </section>

        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-semibold">
            <Icon name="calendar-today" className="h-5 w-5 text-primary" />
            Rental Information
          </h2>

          <div className="space-y-6">
            <DetailsField
              label="Pickup Location"
              type="text"
              value={pickupLocation}
              onChange={setPickupLocation}
              placeholder="Airport, hotel, or city pickup point"
              icon="location"
            />

            <div className="grid grid-cols-2 gap-4">
              <DateField label="Pickup Date" value={pickupDate} onChange={setPickupDate} type="date" />
              <DateField label="Pickup Time" value={pickupTime} onChange={setPickupTime} type="time" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <DateField label="Return Date" value={returnDate} onChange={setReturnDate} type="date" />
              <DateField label="Return Time" value={returnTime} onChange={setReturnTime} type="time" />
            </div>

            <div className="flex items-center justify-between rounded-lg border border-primary-container bg-primary-container/30 p-4">
              <div className="flex items-center gap-3">
                <Icon name="person-pin" className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-on-primary-container">Driver Required</p>
                  <p className="text-xs text-on-surface-variant">Professional chauffeur service</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDriverRequired((current) => !current)}
                className={`relative h-6 w-11 rounded-full transition-colors ${
                  driverRequired ? "bg-primary" : "bg-outline-variant"
                }`}
                aria-pressed={driverRequired}
              >
                <span
                  className={`absolute top-[2px] h-5 w-5 rounded-full border border-white bg-white transition-transform ${
                    driverRequired ? "translate-x-5" : "translate-x-[2px]"
                  }`}
                />
              </button>
            </div>

            {!isValid ? (
              <p className="rounded-lg border border-accent/25 bg-accent-soft/40 px-4 py-3 text-sm text-foreground">
                Enter a valid pickup and return window to continue. Return time must be later than pickup.
              </p>
            ) : null}
          </div>
        </section>

        <section className="mb-8">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-semibold">
            <Icon name="check-circle" className="h-5 w-5 text-primary" />
            Premium Extras
          </h2>

          <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4">
            {extraOptions.map((option) => {
              const selected = selectedExtras.includes(option.id);
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => toggleExtra(option.id)}
                  className={`relative flex min-w-[160px] flex-col items-center rounded-xl bg-white p-4 text-center shadow-sm transition-transform active:scale-95 ${
                    selected ? "border-2 border-primary" : "border border-border-subtle"
                  }`}
                >
                  {selected ? (
                    <span className="absolute top-2 right-2 text-primary">
                      <Icon name="check-circle" className="h-5 w-5" />
                    </span>
                  ) : null}
                  <div
                    className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${
                      selected ? "bg-primary-container" : "bg-surface-container-low"
                    }`}
                  >
                    <Icon name={option.icon} className="h-6 w-6 text-primary" />
                  </div>
                  <p className="mb-1 text-sm font-semibold">{option.title}</p>
                  <p className="font-bold text-primary">{formatMoney(option.pricePerDay)}/day</p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="mb-8 rounded-xl border border-border-subtle bg-surface-container-low p-6">
          <h2 className="mb-6 text-xl font-semibold">Price Summary</h2>
          <div className="space-y-3">
            <SummaryRow
              label={`Rental Cost (${bookingSummary.rentalDays || 0} Days)`}
              value={formatMoney(bookingSummary.rentalCost)}
            />
            <SummaryRow label="Premium Extras" value={formatMoney(bookingSummary.extrasCost)} />
            {driverRequired ? (
              <SummaryRow label="Professional Driver" value={formatMoney(bookingSummary.chauffeurCost)} />
            ) : null}
            <SummaryRow label="Service Fee" value={formatMoney(bookingSummary.serviceFee)} />
            <SummaryRow label="Airport Tax" value={formatMoney(bookingSummary.airportTax)} />
            <div className="mt-4 flex items-center justify-between border-t border-outline-variant pt-4">
              <span className="text-2xl font-semibold">Total</span>
              <span className="text-2xl font-semibold text-primary">{formatMoney(bookingSummary.total)}</span>
            </div>
          </div>
        </section>
      </main>

      <section className="mx-auto w-full max-w-[1440px] px-4 pb-16">
        <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-on-surface-variant">Estimated Total</p>
              <p className="mt-1 text-2xl font-semibold text-primary">{formatMoney(bookingSummary.total)}</p>
            </div>
            <Link
              href={isValid ? detailsHref : "#"}
              aria-disabled={!isValid}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-semibold text-white ${
                isValid ? "bg-primary hover:bg-primary-strong" : "cursor-not-allowed bg-outline"
              }`}
            >
              Continue to Details
              <Icon name="arrow-forward" className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </div>
      </section>

      <Link
        href={buildVehicleWhatsAppHref(vehicle.name)}
        className="fixed right-6 bottom-6 z-50 inline-flex items-center rounded-full bg-whatsapp px-6 py-3 text-white shadow-lg transition-all hover:brightness-110 active:scale-90"
      >
        <div className="flex items-center gap-3">
          <Icon name="chat" className="h-5 w-5" />
          <span className="text-sm font-semibold">Chat on WhatsApp</span>
        </div>
      </Link>
      <SiteFooter />
    </div>
  );
}

function StepperStep({
  label,
  status,
  step,
}: {
  label: string;
  status: "done" | "active" | "upcoming";
  step: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`flex h-8 w-8 items-center justify-center rounded-full ${
          status === "done"
            ? "bg-success text-white"
            : status === "active"
              ? "bg-primary text-white ring-4 ring-primary-container"
              : "bg-surface-container-high text-outline"
        }`}
      >
        {status === "done" ? (
          <Icon name="check" className="h-[18px] w-[18px]" />
        ) : (
          <span className="text-sm font-bold">{step}</span>
        )}
      </div>
      <span
        className={`text-xs font-semibold ${
          status === "active"
            ? "text-primary"
            : status === "done"
              ? "text-on-surface-variant"
              : "text-outline"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function DateField({
  label,
  value,
  onChange,
  type,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type: "date" | "time";
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-on-surface-variant">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-lg border border-border-subtle bg-white px-4 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}

function DetailsField({
  label,
  value,
  onChange,
  placeholder,
  type,
  icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type: "text";
  icon: "location";
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-on-surface-variant">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="h-12 w-full rounded-lg border border-border-subtle bg-white px-4 pl-11 text-base outline-none focus:border-primary"
        />
        <span className="absolute top-1/2 left-4 -translate-y-1/2 text-primary">
          <Icon name={icon} className="h-5 w-5" />
        </span>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-base">
      <span className="text-on-surface-variant">{label}</span>
      <span>{value}</span>
    </div>
  );
}
