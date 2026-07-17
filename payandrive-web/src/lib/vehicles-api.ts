import { getVehicleBySlugOrFallback, vehicleCatalog, type VehicleViewData } from "@/components/site-data";

export type BackendCar = {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  dailyRate: number | string;
  status: string;
  category: string;
  city: string | null;
};

const apiBaseUrl = process.env.PAYANDRIVE_API_BASE_URL ?? "http://localhost:3500/api/v1";

export async function fetchFrontendVehicles(): Promise<VehicleViewData[]> {
  const cars = await fetchCars();
  if (cars.length === 0) {
    return vehicleCatalog;
  }

  return cars.map(mapBackendCarToVehicleViewData);
}

export async function fetchFrontendVehicleBySlug(
  slug: string,
  searchParams?: Record<string, string | string[] | undefined>,
): Promise<VehicleViewData> {
  const cars = await fetchCars();
  const matchedCar = cars.find((car) => slugify(car.name) === slug);

  if (!matchedCar) {
    return getVehicleBySlugOrFallback(slug, searchParams);
  }

  return mapBackendCarToVehicleViewData(matchedCar);
}

async function fetchCars(): Promise<BackendCar[]> {
  try {
    const response = await fetch(`${apiBaseUrl}/cars`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const payload = (await response.json()) as unknown;
    return Array.isArray(payload) ? (payload as BackendCar[]) : [];
  } catch {
    return [];
  }
}

function mapBackendCarToVehicleViewData(car: BackendCar): VehicleViewData {
  const template = selectTemplateForCategory(car.category);
  const dailyRate = Number(car.dailyRate);
  const formattedRate = formatNairaAmount(Number.isFinite(dailyRate) ? dailyRate : 0);
  const city = car.city ?? "Nigeria";
  const categoryLabel = toTitleCase(car.category);
  const slug = slugify(car.name);
  const totalEstimate = formatNairaAmount((Number.isFinite(dailyRate) ? dailyRate : 0) * 2);

  return {
    ...template,
    slug,
    name: car.name,
    title: car.name,
    price: formattedRate,
    badge: categoryLabel,
    subtitle: `${car.brand} ${car.model} • ${car.year} • ${city}`,
    summary: `${car.name} is available in ${city} for ${formattedRate} per day through PayanDrive's concierge booking experience.`,
    experience: `Drive the ${car.brand} ${car.model} with a polished handoff in ${city}. This ${categoryLabel.toLowerCase()} option is available for streamlined booking, verified coordination, and online payment.`,
    badgeClassName: template.badgeClassName,
    specs: [
      { label: "Brand", value: car.brand, icon: "shield" },
      { label: "Model", value: car.model, icon: "car" },
      { label: "Year", value: String(car.year), icon: "calendar-today" },
      { label: "City", value: city, icon: "location" },
    ],
    featureRow: [
      { label: categoryLabel, icon: "car" },
      { label: city, icon: "location" },
      { label: car.year.toString(), icon: "calendar-today" },
    ],
    tabContent: {
      overview: [
        `${car.name} is available for bookings in ${city}.`,
        `Daily rate starts from ${formattedRate}, with concierge support from inquiry to handoff.`,
      ],
      features: [
        `${car.brand} ${car.model} in ${car.year} model year.`,
        `Category: ${categoryLabel}. Built for smooth bookings and polished arrivals.`,
      ],
      requirements: [
        "Valid driver's license and matching booking identity.",
        "Pickup details and payment confirmation are required before handoff.",
      ],
      reviews: [
        "Newly synchronized from live inventory.",
        "Chat on WhatsApp for custom pickup timing, corporate rates, or airport coordination.",
      ],
    },
    booking: {
      estimatedTotal: totalEstimate,
      duration: "2 days",
    },
    host: {
      ...template.host,
      meta: `PayanDrive Fleet • ${city}`,
    },
  };
}

function selectTemplateForCategory(category: string) {
  const normalized = category.toLowerCase();

  if (normalized.includes("family") || normalized.includes("minivan")) {
    return vehicleCatalog[1] ?? vehicleCatalog[0];
  }

  if (normalized.includes("suv") || normalized.includes("adventure")) {
    return vehicleCatalog[1] ?? vehicleCatalog[0];
  }

  if (normalized.includes("performance") || normalized.includes("luxury")) {
    return vehicleCatalog[0];
  }

  return vehicleCatalog[0];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function toTitleCase(value: string) {
  return value
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function formatNairaAmount(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}
