import type { Metadata } from "next";

import { VehiclePage } from "@/components/vehicle-page";
import { fetchFrontendVehicles } from "@/lib/vehicles-api";

export const metadata: Metadata = {
  title: "PayanDrive Vehicles | Browse Premium Cars",
  description:
    "Explore PayanDrive's premium fleet, compare vehicle options, and move seamlessly into booking or WhatsApp assistance.",
};

export default async function Vehicles() {
  const vehicles = await fetchFrontendVehicles();

  return <VehiclePage vehicles={vehicles} />;
}
