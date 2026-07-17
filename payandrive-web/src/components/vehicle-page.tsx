"use client";

import Image from "next/image";
import Link from "next/link";
import { startTransition, useDeferredValue, useState } from "react";

import { buildVehicleWhatsAppHref, type VehicleViewData, vehicleCatalog } from "@/components/site-data";
import { Icon } from "@/components/site-icons";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

const quickFilters = ["Electric", "Convertible", "SUV", "Luxury"];

export function VehiclePage({ vehicles = vehicleCatalog }: { vehicles?: VehicleViewData[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"recommended" | "price-low" | "price-high" | "rating">(
    "recommended",
  );
  const deferredSearchQuery = useDeferredValue(searchQuery);

  const normalizedQuery = deferredSearchQuery.trim().toLowerCase();
  const visibleVehicles = vehicles
    .filter((vehicle) => {
      if (!normalizedQuery) {
        return true;
      }

      const haystack = [
        vehicle.name,
        vehicle.subtitle,
        vehicle.summary,
        vehicle.badge,
        ...vehicle.specs.map((spec) => `${spec.label} ${spec.value}`),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    })
    .filter((vehicle) => {
      if (activeFilter === "All") {
        return true;
      }

      const filterKey = activeFilter.toLowerCase();
      const specText = vehicle.specs.map((spec) => spec.value.toLowerCase()).join(" ");
      const searchableText = `${vehicle.badge} ${vehicle.subtitle} ${vehicle.summary} ${specText}`.toLowerCase();

      switch (filterKey) {
        case "electric":
          return searchableText.includes("electric") || searchableText.includes("hybrid");
        case "convertible":
          return searchableText.includes("coupe") || searchableText.includes("convertible");
        case "suv":
          return searchableText.includes("suv") || searchableText.includes("adventure");
        case "luxury":
          return searchableText.includes("luxury") || searchableText.includes("executive");
        default:
          return true;
      }
    })
    .sort((left, right) => {
      const leftPrice = Number(left.price.replace(/[^0-9.]/g, ""));
      const rightPrice = Number(right.price.replace(/[^0-9.]/g, ""));

      if (sortBy === "price-low") {
        return leftPrice - rightPrice;
      }

      if (sortBy === "price-high") {
        return rightPrice - leftPrice;
      }

      if (sortBy === "rating") {
        return Number(right.rating) - Number(left.rating);
      }

      return Number(right.reviewCount) - Number(left.reviewCount);
    });

  return (
    <div className="min-h-screen bg-surface text-foreground">
      <SiteHeader browseHref="/vehicles" bookingHref="/vehicles" />

      <main className="mx-auto max-w-[1440px] pb-16">
        <section className="px-4 pt-6 pb-4">
          <div className="flex flex-col gap-3">
            <div className="group relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-outline">
                <Icon name="search" className="h-5 w-5" />
              </div>
              <input
                type="text"
                placeholder="Search for your next drive..."
                value={searchQuery}
                onChange={(event) =>
                  startTransition(() => {
                    setSearchQuery(event.target.value);
                  })
                }
                className="h-12 w-full rounded-xl border-none bg-surface-container-low pl-12 pr-4 text-base shadow-sm placeholder:text-outline-variant focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="hide-scrollbar flex gap-2 overflow-x-auto py-2">
              <button
                type="button"
                onClick={() => setActiveFilter("All")}
                className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${
                  activeFilter === "All"
                    ? "bg-primary-container text-on-primary-container"
                    : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"
                }`}
              >
                <Icon name="filter" className="h-[18px] w-[18px]" />
                All Vehicles
              </button>
              {quickFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                    activeFilter === filter
                      ? "bg-primary text-white"
                      : "bg-surface-container-high text-on-surface-variant hover:bg-surface-variant"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-2">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-on-surface-variant">
              Showing {visibleVehicles.length} premium {visibleVehicles.length === 1 ? "car" : "cars"}
            </p>
            <label className="flex items-center gap-2 text-sm font-semibold text-primary">
              <span>Sort by</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(event) =>
                    setSortBy(
                      event.target.value as "recommended" | "price-low" | "price-high" | "rating",
                    )
                  }
                  className="appearance-none rounded-full border border-border-subtle bg-white px-4 py-2 pr-9 text-sm text-foreground outline-none"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Best Rated</option>
                </select>
                <Icon name="chevron-down" className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2" />
              </div>
            </label>
          </div>
        </section>

        <section className="flex flex-col gap-6 px-4 py-4">
          {visibleVehicles.map((vehicle) => (
            <article
              key={vehicle.slug}
              className="group overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm transition-all duration-300 hover:shadow-lg"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={vehicle.heroImage}
                  alt={vehicle.alt}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-3 right-3">
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/80 text-foreground backdrop-blur-md transition-transform active:scale-90"
                    aria-label={`Save ${vehicle.name}`}
                  >
                    <Icon name="heart" className="h-5 w-5" />
                  </button>
                </div>
                <div
                  className={`absolute bottom-3 left-3 rounded-full px-3 py-1 text-sm font-semibold backdrop-blur-sm ${vehicle.badgeClassName}`}
                >
                  {vehicle.badge}
                </div>
              </div>

              <div className="p-6">
                <div className="mb-2 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">{vehicle.name}</h3>
                    <p className="text-sm text-on-surface-variant">{vehicle.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-semibold text-primary">{vehicle.price}</span>
                    <span className="text-sm text-on-surface-variant">/day</span>
                  </div>
                </div>

                <div className="my-4 flex flex-wrap gap-3 border-y border-border-subtle py-4">
                  {vehicle.specs.map((feature) => (
                    <div
                      key={`${vehicle.slug}-${feature.label}`}
                      className="inline-flex items-center gap-1 text-on-surface-variant"
                    >
                      <Icon name={feature.icon} className="h-5 w-5" />
                      <span className="text-xs">{feature.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Link
                    href={`/vehicles/${vehicle.slug}`}
                    className="flex-1 rounded-lg bg-primary py-3 text-center text-sm font-semibold text-white transition-all hover:bg-primary-strong active:scale-[0.98]"
                  >
                    View Details
                  </Link>
                  <Link
                    href={buildVehicleWhatsAppHref(vehicle.name)}
                    className="flex aspect-square w-12 items-center justify-center rounded-lg border border-border-subtle text-primary transition-transform active:scale-95"
                    aria-label={`Share ${vehicle.name}`}
                  >
                    <Icon name="share" className="h-5 w-5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}

          {visibleVehicles.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border-subtle bg-white px-6 py-10 text-center">
              <p className="text-lg font-semibold text-foreground">No vehicles match this search yet.</p>
              <p className="mt-2 text-sm text-on-surface-variant">
                Try a different keyword or switch to another filter to see more of the fleet.
              </p>
            </div>
          ) : null}

          <div className="relative overflow-hidden rounded-xl bg-primary p-12 text-white">
            <div className="relative z-10">
              <h4 className="text-2xl font-semibold">Business Pass</h4>
              <p className="mt-2 mb-6 max-w-sm text-base opacity-90">
                Unlock exclusive rates for long-term corporate rentals.
              </p>
              <button
                type="button"
                className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary transition-transform active:scale-95"
              >
                Learn More
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-primary-container/20 blur-2xl" />
          </div>
        </section>
      </main>

      <Link
        href={buildVehicleWhatsAppHref()}
        className="fixed right-6 bottom-6 z-50 inline-flex items-center rounded-full bg-whatsapp px-6 py-3 text-white shadow-lg transition-transform active:scale-90"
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
