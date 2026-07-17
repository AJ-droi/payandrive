import type { Metadata } from "next";

import { vehicleCatalog } from "@/components/site-data";
import { VehicleConfirmationPage } from "@/components/vehicle-confirmation-page";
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
      title: `Booking Confirmed | ${vehicle.title} | PayanDrive`,
      description: `Your booking for ${vehicle.title} has been confirmed.`,
    }));
  });
}

export default async function VehicleConfirmationRoute({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const vehicle = await fetchFrontendVehicleBySlug(slug, resolvedSearchParams);

  return <VehicleConfirmationPage vehicle={vehicle} />;
}
