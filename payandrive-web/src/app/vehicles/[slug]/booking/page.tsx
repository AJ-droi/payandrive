import type { Metadata } from "next";

import { vehicleCatalog } from "@/components/site-data";
import { VehicleBookingPage } from "@/components/vehicle-booking-page";
import { fetchFrontendVehicleBySlug } from "@/lib/vehicles-api";

export function generateStaticParams() {
  return vehicleCatalog.map((vehicle) => ({ slug: vehicle.slug }));
}

export function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  return Promise.all([params, searchParams]).then(([{ slug }, resolvedSearchParams]) => {
    return fetchFrontendVehicleBySlug(slug, resolvedSearchParams).then((vehicle) => ({
      title: `PayanDrive - Booking ${vehicle.title}`,
      description: `Configure pickup, return, and extras for ${vehicle.title}.`,
    }));
  });
}

export default async function VehicleBookingRoute({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const vehicle = await fetchFrontendVehicleBySlug(slug, resolvedSearchParams);

  return <VehicleBookingPage vehicle={vehicle} />;
}
