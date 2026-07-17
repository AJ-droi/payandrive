export type BookingSelections = {
  pickupLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  driverRequired: boolean;
  selectedExtras: string[];
};

export type CustomerDetails = {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  licenseNumber: string;
  notes: string;
  licenseDocumentName: string;
  idDocumentName: string;
};

export type ExtraOption = {
  id: string;
  title: string;
  pricePerDay: number;
  icon: "child-seat" | "wifi" | "group-add";
  selectedByDefault?: boolean;
};

export const extraOptions: ExtraOption[] = [
  { id: "child-seat", title: "Child Seat", pricePerDay: 15, icon: "child-seat" },
  {
    id: "wifi",
    title: "Unlimited WiFi",
    pricePerDay: 10,
    icon: "wifi",
    selectedByDefault: true,
  },
  { id: "additional-driver", title: "Additional Driver", pricePerDay: 25, icon: "group-add" },
];

export const defaultBookingSelections: BookingSelections = {
  pickupLocation: "Nnamdi Azikiwe International Airport, Abuja",
  pickupDate: "",
  pickupTime: "10:00",
  returnDate: "",
  returnTime: "10:00",
  driverRequired: false,
  selectedExtras: extraOptions
    .filter((option) => option.selectedByDefault)
    .map((option) => option.id),
};

export const defaultCustomerDetails: CustomerDetails = {
  fullName: "",
  phoneNumber: "",
  emailAddress: "",
  licenseNumber: "",
  notes: "",
  licenseDocumentName: "",
  idDocumentName: "",
};

export function parsePrice(price: string) {
  return Number(price.replace(/[^0-9.]/g, "")) || 0;
}

export function combineDateTime(date: string, time: string) {
  if (!date) {
    return null;
  }

  return new Date(`${date}T${time || "00:00"}`);
}

export function getRentalDays(pickupDate: string, returnDate: string) {
  if (!pickupDate || !returnDate) {
    return 0;
  }

  const pickup = new Date(`${pickupDate}T00:00:00`);
  const dropoff = new Date(`${returnDate}T00:00:00`);
  const diffMs = dropoff.getTime() - pickup.getTime();

  if (!Number.isFinite(diffMs) || diffMs < 0) {
    return 0;
  }

  return Math.max(1, Math.ceil(diffMs / 86400000));
}

export function calculateBookingSummary(
  price: string,
  selections: BookingSelections,
) {
  const rentalDays = getRentalDays(selections.pickupDate, selections.returnDate);
  const baseDailyRate = parsePrice(price);
  const rentalCost = baseDailyRate * rentalDays;
  const extrasCost = selections.selectedExtras.reduce((sum, extraId) => {
    const option = extraOptions.find((item) => item.id === extraId);
    return sum + (option ? option.pricePerDay * rentalDays : 0);
  }, 0);
  const chauffeurCost = selections.driverRequired ? 40 * rentalDays : 0;
  const serviceFee = Number((rentalCost * 0.04).toFixed(2));
  const airportTax = Number((rentalCost * 0.055).toFixed(2));
  const total = Number((rentalCost + extrasCost + chauffeurCost + serviceFee + airportTax).toFixed(2));

  return {
    rentalDays,
    baseDailyRate,
    rentalCost,
    extrasCost,
    chauffeurCost,
    serviceFee,
    airportTax,
    total,
  };
}

export function isBookingSelectionValid(selections: BookingSelections) {
  const pickupAt = combineDateTime(selections.pickupDate, selections.pickupTime);
  const returnAt = combineDateTime(selections.returnDate, selections.returnTime);

  if (!selections.pickupLocation.trim() || !pickupAt || !returnAt) {
    return false;
  }

  return returnAt.getTime() > pickupAt.getTime();
}

export function isCustomerDetailsValid(details: CustomerDetails) {
  const emailValid = /\S+@\S+\.\S+/.test(details.emailAddress);
  const phoneValid = details.phoneNumber.replace(/[^\d+]/g, "").length >= 10;

  return Boolean(
    details.fullName.trim() &&
      phoneValid &&
      emailValid &&
      details.licenseNumber.trim() &&
      details.licenseDocumentName &&
      details.idDocumentName,
  );
}

export function bookingSelectionsFromSearchParams(searchParams: URLSearchParams) {
  const selectedExtras = searchParams.get("extras");

  return {
    pickupLocation: searchParams.get("pickupLocation") ?? defaultBookingSelections.pickupLocation,
    pickupDate: searchParams.get("pickupDate") ?? defaultBookingSelections.pickupDate,
    pickupTime: searchParams.get("pickupTime") ?? defaultBookingSelections.pickupTime,
    returnDate: searchParams.get("returnDate") ?? defaultBookingSelections.returnDate,
    returnTime: searchParams.get("returnTime") ?? defaultBookingSelections.returnTime,
    driverRequired: searchParams.get("driverRequired") === "true",
    selectedExtras: selectedExtras
      ? selectedExtras.split(",").filter(Boolean)
      : defaultBookingSelections.selectedExtras,
  } satisfies BookingSelections;
}

export function customerDetailsFromSearchParams(searchParams: URLSearchParams) {
  return {
    fullName: searchParams.get("fullName") ?? defaultCustomerDetails.fullName,
    phoneNumber: searchParams.get("phoneNumber") ?? defaultCustomerDetails.phoneNumber,
    emailAddress: searchParams.get("emailAddress") ?? defaultCustomerDetails.emailAddress,
    licenseNumber: searchParams.get("licenseNumber") ?? defaultCustomerDetails.licenseNumber,
    notes: searchParams.get("notes") ?? defaultCustomerDetails.notes,
    licenseDocumentName:
      searchParams.get("licenseDocumentName") ?? defaultCustomerDetails.licenseDocumentName,
    idDocumentName: searchParams.get("idDocumentName") ?? defaultCustomerDetails.idDocumentName,
  } satisfies CustomerDetails;
}

export function buildBookingQuery(
  selections: BookingSelections,
  details?: Partial<CustomerDetails>,
) {
  const params = new URLSearchParams();

  params.set("pickupLocation", selections.pickupLocation);
  params.set("pickupDate", selections.pickupDate);
  params.set("pickupTime", selections.pickupTime);
  params.set("returnDate", selections.returnDate);
  params.set("returnTime", selections.returnTime);
  params.set("driverRequired", String(selections.driverRequired));
  params.set("extras", selections.selectedExtras.join(","));

  if (details) {
    const detailEntries = Object.entries(details).filter(([, value]) => value);
    for (const [key, value] of detailEntries) {
      params.set(key, String(value));
    }
  }

  return params.toString();
}

export function formatMoney(amount: number) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateRange(pickupDate: string, returnDate: string) {
  if (!pickupDate || !returnDate) {
    return "Select your travel dates";
  }

  const pickup = new Date(`${pickupDate}T00:00:00`);
  const dropoff = new Date(`${returnDate}T00:00:00`);

  return `${pickup.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })} - ${dropoff.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })}`;
}
