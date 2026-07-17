"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

import {
  bookingSelectionsFromSearchParams,
  buildBookingQuery,
  calculateBookingSummary,
  customerDetailsFromSearchParams,
  formatMoney,
  isCustomerDetailsValid,
} from "@/components/booking-utils";
import { buildVehicleWhatsAppHref } from "@/components/site-data";
import type { VehicleViewData } from "@/components/site-data";
import { Icon } from "@/components/site-icons";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export function VehicleCustomerDetailsPage({
  vehicle,
}: {
  vehicle: VehicleViewData;
}) {
  const searchParams = useSearchParams();
  const selections = bookingSelectionsFromSearchParams(searchParams);
  const initialDetails = customerDetailsFromSearchParams(searchParams);
  const [fullName, setFullName] = useState(initialDetails.fullName);
  const [phoneNumber, setPhoneNumber] = useState(initialDetails.phoneNumber);
  const [emailAddress, setEmailAddress] = useState(initialDetails.emailAddress);
  const [licenseNumber, setLicenseNumber] = useState(initialDetails.licenseNumber);
  const [notes, setNotes] = useState(initialDetails.notes);
  const [licenseDocumentName, setLicenseDocumentName] = useState(initialDetails.licenseDocumentName);
  const [idDocumentName, setIdDocumentName] = useState(initialDetails.idDocumentName);

  const customerDetails = {
    fullName,
    phoneNumber,
    emailAddress,
    licenseNumber,
    notes,
    licenseDocumentName,
    idDocumentName,
  };
  const paymentHref = `/vehicles/${vehicle.slug}/payment?${buildBookingQuery(selections, customerDetails)}`;
  const bookingSummary = calculateBookingSummary(vehicle.price, selections);
  const isValid = isCustomerDetailsValid(customerDetails);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader browseHref="/vehicles" bookingHref={paymentHref} />

      <nav className="border-b border-border-subtle bg-surface-container-lowest px-4 py-6">
        <div className="relative mx-auto flex max-w-md items-center justify-between">
          <div className="absolute top-4 left-0 -z-10 h-[2px] w-full bg-outline-variant" />
          <div className="absolute top-4 left-0 -z-10 h-[2px] w-[66%] bg-primary" />

          <DetailsStep label="Vehicle" status="done" step="1" />
          <DetailsStep label="Booking" status="done" step="2" />
          <DetailsStep label="Details" status="active" step="3" />
          <DetailsStep label="Payment" status="upcoming" step="4" />
        </div>
      </nav>

      <main className="mx-auto max-w-md space-y-6 px-4 pt-6">
        <div>
          <Link
            href={`/vehicles/${vehicle.slug}/booking?${buildBookingQuery(selections)}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
          >
            <Icon name="arrow-back" className="h-4 w-4" />
            Back to booking details
          </Link>
        </div>
        <header>
          <h2 className="text-[32px] leading-[1.2] font-bold text-foreground">Customer Details</h2>
          <p className="mt-1 text-sm text-on-surface-variant">
            Please provide accurate information for verification.
          </p>
        </header>

        <section className="space-y-4">
          <h3 className="flex items-center gap-3 text-xl font-semibold">
            <Icon name="person" className="h-5 w-5 text-primary" />
            Personal Information
          </h3>

          <div className="space-y-3">
            <DetailsField
              label="Full Name"
              placeholder="John Doe"
              value={fullName}
              onChange={setFullName}
              type="text"
            />
            <DetailsField
              label="Phone Number"
              placeholder="+234 800 000 0000"
              value={phoneNumber}
              onChange={setPhoneNumber}
              type="tel"
            />
            <DetailsField
              label="Email Address"
              placeholder="john.doe@example.com"
              value={emailAddress}
              onChange={setEmailAddress}
              type="email"
            />
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="flex items-center gap-3 text-xl font-semibold">
            <Icon name="badge" className="h-5 w-5 text-primary" />
            License Details
          </h3>

          <DetailsField
            label="Driver's License Number"
            placeholder="AB1234567"
            value={licenseNumber}
            onChange={setLicenseNumber}
            type="text"
          />
        </section>

        <section className="space-y-4">
          <h3 className="flex items-center gap-3 text-xl font-semibold">
            <Icon name="cloud-upload" className="h-5 w-5 text-primary" />
            Document Upload
          </h3>

          <div className="grid grid-cols-1 gap-4">
            <UploadCard
              icon="license"
              title="Driver's License"
              description={licenseDocumentName || "Front side. Click to upload"}
              onFileSelect={setLicenseDocumentName}
            />
            <UploadCard
              icon="account-box"
              title="Government ID"
              description={idDocumentName || "Passport or ID card. Click to upload"}
              onFileSelect={setIdDocumentName}
            />
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="flex items-center gap-3 text-xl font-semibold">
            <Icon name="document" className="h-5 w-5 text-primary" />
            Special Instructions
          </h3>

          <div className="space-y-1">
            <label className="ml-1 text-sm font-semibold text-on-surface-variant">
              Additional Notes
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Any specific requests or requirements..."
              className="w-full resize-none rounded-lg border border-outline-variant bg-surface-container-low p-4 outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          {!isValid ? (
            <p className="rounded-lg border border-accent/25 bg-accent-soft/40 px-4 py-3 text-sm text-foreground">
              Add complete contact details and both ID files before continuing to payment.
            </p>
          ) : null}
        </section>
      </main>

      <section className="mx-auto max-w-md px-4 py-10">
        <div className="rounded-2xl border border-border-subtle bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-on-surface-variant">Estimated Total</span>
              <span className="text-2xl font-semibold text-foreground">{formatMoney(bookingSummary.total)}</span>
            </div>
            <Link
              href={isValid ? paymentHref : "#"}
              aria-disabled={!isValid}
              className={`flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm font-semibold text-white ${
                isValid ? "bg-primary hover:bg-primary-strong" : "cursor-not-allowed bg-outline"
              }`}
            >
              Continue to Payment
              <Icon name="arrow-forward" className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <div className="pointer-events-none fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3">
        <Link
          href={buildVehicleWhatsAppHref(vehicle.name)}
          className="pointer-events-auto flex items-center gap-3 rounded-full bg-whatsapp px-6 py-3 text-white shadow-lg transition-transform active:scale-90"
        >
          <Icon name="chat" className="h-5 w-5" />
          <span className="text-sm font-semibold">Chat on WhatsApp</span>
        </Link>
      </div>
      <SiteFooter />
    </div>
  );
}

function DetailsStep({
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
        className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm ${
          status === "done"
            ? "bg-success text-white"
            : status === "active"
              ? "bg-primary text-white ring-4 ring-primary-container"
              : "bg-outline-variant text-on-surface-variant"
        }`}
      >
        {status === "done" ? (
          <Icon name="check" className="h-[18px] w-[18px]" />
        ) : (
          <span className="text-sm font-bold">{step}</span>
        )}
      </div>
      <span
        className={`text-[12px] font-semibold ${
          status === "done"
            ? "text-success"
            : status === "active"
              ? "font-bold text-primary"
              : "text-outline"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function DetailsField({
  label,
  placeholder,
  value,
  onChange,
  type,
}: {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  type: "text" | "tel" | "email";
}) {
  return (
    <div className="space-y-1">
      <label className="ml-1 text-sm font-semibold text-on-surface-variant">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-12 w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 outline-none transition-all focus:border-primary focus:ring-1 focus:ring-primary"
      />
    </div>
  );
}

function UploadCard({
  icon,
  title,
  description,
  onFileSelect,
}: {
  icon: "license" | "account-box";
  title: string;
  description: string;
  onFileSelect: (fileName: string) => void;
}) {
  return (
    <label className="group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low p-6 text-center transition-all hover:border-primary hover:bg-primary-container/5">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <p className="mb-1 text-sm font-semibold text-foreground">{title}</p>
      <p className="text-xs text-on-surface-variant">{description}</p>
      <input
        type="file"
        className="absolute inset-0 cursor-pointer opacity-0"
        onChange={(event) => onFileSelect(event.target.files?.[0]?.name ?? "")}
      />
    </label>
  );
}
