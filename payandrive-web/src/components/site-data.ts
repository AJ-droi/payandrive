import type { IconName } from "@/components/site-icons";

export type VehicleDetailItem = {
  label: string;
  icon: IconName;
};

export type FleetCard = {
  slug: string;
  name: string;
  price: string;
  rating: string;
  badge: string;
  summary: string;
  details: VehicleDetailItem[];
  image: string;
  alt: string;
};

export type VehicleViewTab = "overview" | "features" | "requirements" | "reviews";

export type VehicleViewData = {
  slug: string;
  name: string;
  title: string;
  price: string;
  rating: string;
  reviewCount: number;
  badge: string;
  badgeClassName: string;
  subtitle: string;
  summary: string;
  heroImage: string;
  gallery: string[];
  alt: string;
  specs: {
    label: string;
    value: string;
    icon: IconName;
  }[];
  featureRow: VehicleDetailItem[];
  experience: string;
  tabs: {
    key: VehicleViewTab;
    label: string;
  }[];
  tabContent: Record<VehicleViewTab, string[]>;
  host: {
    name: string;
    meta: string;
    image: string;
    alt: string;
  };
  booking: {
    estimatedTotal: string;
    duration: string;
  };
};

export type Benefit = {
  title: string;
  description: string;
  icon: IconName;
};

export type Step = {
  number: string;
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export const whatsappPhoneNumber = "2348012345678";
export const whatsappDefaultMessage =
  "Hi PayanDrive, I would like help choosing and booking a vehicle.";
export const whatsappHref = `https://wa.me/${whatsappPhoneNumber}?text=${encodeURIComponent(
  whatsappDefaultMessage,
)}`;

export const fleetCards: FleetCard[] = [
  {
    slug: "luxury-performance-coupe",
    name: "Luxury Performance Coupe",
    price: "₦299,000",
    rating: "4.9",
    badge: "Performance",
    summary:
      "A refined two-seater for high-impact meetings, special occasions, and memorable city driving.",
    details: [
      { label: "2 Seats", icon: "seats" },
      { label: "Automatic", icon: "transmission" },
      { label: "Petrol", icon: "fuel" },
    ],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDimZZDfcXR4U-68wh-a5u0ia3X0aVmpgCoYqH-JFNysr55-Fn3F4JomM1JTmKRM1mRsta6-XXTTWzBmFWGbQqlIK95sn0zf8mGXg7DWNliIO07EKy1DujL3n8J6keWEbD55xTbOlfIrs4bnuwyOVmObXtcST-z8cS-hVMmgXFJa44optEwXewy3VxwcevPeK3nLNivjCzEWxPBmyPWHcxn-THmkZ7q8twEXCScCwtE8zHTmwevqnVcMzdIMCLHuXYVFV-RAZfU4k0",
    alt: "Black premium sports coupe in a futuristic showroom.",
  },
  {
    slug: "executive-family-minivan",
    name: "Executive Family Minivan",
    price: "₦189,000",
    rating: "5.0",
    badge: "Family Elite",
    summary:
      "A roomy premium shuttle for airport transfers, weekend escapes, and group comfort.",
    details: [
      { label: "7 Seats", icon: "seats" },
      { label: "4 Bags", icon: "bags" },
      { label: "Hybrid", icon: "hybrid" },
    ],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrwpuWEjV-Wzfz1KZ-qbeS__igK2HQeMCFYhiLEnUWjM29V3Y_VwpxnYP48HSCljMHU-H4bPbj0wcojFuAM8MEAvN4pA0eUMQtZ2H91RbAj8xQtchFlqQla6gUrtW-J0Xwg-_O70kkOk-Pitq0nCnwAvwDgEWOgXawcRN3E5uhJCh7xnBe4HJm6xvtczDadPxJGg_HnqbKwWgBnZfQAlcSQRI-3YzcXbXErGWZqvdXR1ERgPA52Z5Cx2GezxqSrP6tqnMhitXlnU",
    alt: "White premium minivan parked on a scenic coastal road.",
  },
  {
    slug: "airport-executive-sedan",
    name: "Airport Executive Sedan",
    price: "₦219,000",
    rating: "4.8",
    badge: "Business Class",
    summary:
      "A polished long-range sedan for airport handoffs, executive transfers, and formal city itineraries.",
    details: [
      { label: "4 Seats", icon: "seats" },
      { label: "Automatic", icon: "transmission" },
      { label: "Petrol", icon: "fuel" },
    ],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPECPX1C7YabJ6Gzgqgw3qOo9ZCJLt7grSfLRKaHirLekbBSTLjJ9DnmhuKkxrCGk4Xsf_wDqaiJti3r1UJJEwSX0UkDMDJdRJ7bXdjZ6KnQh8atDQyBObRLbA-Xsnbz3NAknFEUq2ao4rE_1QXKu183NVnxcQftdC0TEHQNIqsMbWlVjJSVTcccfOa933zQp4Wo-g1SwwbMOc55Q8wSE7ebhg03-wKHe43VBSm4D5x9ZUnM-Jr1zyVdaYe_Br45_Cvaua03ous94",
    alt: "Luxury silver sedan parked on an elegant city street at sunset.",
  },
  {
    slug: "weekend-luxury-suv",
    name: "Weekend Luxury SUV",
    price: "₦249,000",
    rating: "4.9",
    badge: "Adventure Luxe",
    summary:
      "A comfort-first SUV tuned for weekend drives, family outings, and high-capacity luggage needs.",
    details: [
      { label: "5 Seats", icon: "seats" },
      { label: "3 Bags", icon: "bags" },
      { label: "Hybrid", icon: "hybrid" },
    ],
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrwpuWEjV-Wzfz1KZ-qbeS__igK2HQeMCFYhiLEnUWjM29V3Y_VwpxnYP48HSCljMHU-H4bPbj0wcojFuAM8MEAvN4pA0eUMQtZ2H91RbAj8xQtchFlqQla6gUrtW-J0Xwg-_O70kkOk-Pitq0nCnwAvwDgEWOgXawcRN3E5uhJCh7xnBe4HJm6xvtczDadPxJGg_HnqbKwWgBnZfQAlcSQRI-3YzcXbXErGWZqvdXR1ERgPA52Z5Cx2GezxqSrP6tqnMhitXlnU",
    alt: "White premium family vehicle styled for coastal leisure travel.",
  },
];

export const benefits: Benefit[] = [
  {
    title: "Instant Booking",
    description:
      "Secure your vehicle in minutes with a streamlined reservation flow built for busy travelers.",
    icon: "bolt",
  },
  {
    title: "Verified Vehicles",
    description:
      "Every car is inspected, detailed, and ready for dependable airport runs or executive trips.",
    icon: "shield",
  },
  {
    title: "Flexible Rentals",
    description:
      "Adjust plans with confidence thanks to transparent timing windows and no-stress support.",
    icon: "calendar",
  },
  {
    title: "24/7 Concierge",
    description:
      "Our team stays available around the clock for changes, pickup coordination, and assistance.",
    icon: "support",
  },
];

export const steps: Step[] = [
  {
    number: "1",
    title: "Choose Vehicle",
    description: "Browse our premium fleet and select the right fit for your trip, team, or family.",
  },
  {
    number: "2",
    title: "Reserve & Pay",
    description: "Lock in dates online or finalize details directly through WhatsApp with our team.",
  },
  {
    number: "3",
    title: "Drive Away",
    description: "Pick up from our hub or coordinate a fast airport or hotel handoff with an agent.",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The booking was seamless. I reached out on WhatsApp and my executive ride was confirmed almost immediately.",
    name: "James D.",
    role: "Corporate Traveler",
    initials: "JD",
  },
  {
    quote:
      "We booked the family van for a weekend trip. The vehicle was spotless and the support team stayed proactive throughout.",
    name: "Sarah M.",
    role: "Verified Renter",
    initials: "SM",
  },
  {
    quote:
      "The airport pickup process was fast, polished, and professional. It felt like a concierge experience from start to finish.",
    name: "Robert K.",
    role: "Frequent Client",
    initials: "RK",
  },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "About", href: "#" },
      { label: "Our Fleet", href: "/vehicles" },
      { label: "Pricing", href: "/vehicles" },
      { label: "Contact", href: "#footer" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "FAQs", href: "#" },
      { label: "Rental Policies", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
];

export const vehicleCatalog: VehicleViewData[] = [
  {
    slug: "luxury-performance-coupe",
    name: "Luxury Performance Coupe",
    title: "Luxury Performance Coupe",
    price: "₦299,000",
    rating: "4.9",
    reviewCount: 124,
    badge: "Verified Luxury",
    badgeClassName: "bg-primary/10 text-primary",
    subtitle: "Italian Engineering • 2024",
    summary:
      "A refined two-seater for high-impact meetings, special occasions, and memorable city driving.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDimZZDfcXR4U-68wh-a5u0ia3X0aVmpgCoYqH-JFNysr55-Fn3F4JomM1JTmKRM1mRsta6-XXTTWzBmFWGbQqlIK95sn0zf8mGXg7DWNliIO07EKy1DujL3n8J6keWEbD55xTbOlfIrs4bnuwyOVmObXtcST-z8cS-hVMmgXFJa44optEwXewy3VxwcevPeK3nLNivjCzEWxPBmyPWHcxn-THmkZ7q8twEXCScCwtE8zHTmwevqnVcMzdIMCLHuXYVFV-RAZfU4k0",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDimZZDfcXR4U-68wh-a5u0ia3X0aVmpgCoYqH-JFNysr55-Fn3F4JomM1JTmKRM1mRsta6-XXTTWzBmFWGbQqlIK95sn0zf8mGXg7DWNliIO07EKy1DujL3n8J6keWEbD55xTbOlfIrs4bnuwyOVmObXtcST-z8cS-hVMmgXFJa44optEwXewy3VxwcevPeK3nLNivjCzEWxPBmyPWHcxn-THmkZ7q8twEXCScCwtE8zHTmwevqnVcMzdIMCLHuXYVFV-RAZfU4k0",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDimZZDfcXR4U-68wh-a5u0ia3X0aVmpgCoYqH-JFNysr55-Fn3F4JomM1JTmKRM1mRsta6-XXTTWzBmFWGbQqlIK95sn0zf8mGXg7DWNliIO07EKy1DujL3n8J6keWEbD55xTbOlfIrs4bnuwyOVmObXtcST-z8cS-hVMmgXFJa44optEwXewy3VxwcevPeK3nLNivjCzEWxPBmyPWHcxn-THmkZ7q8twEXCScCwtE8zHTmwevqnVcMzdIMCLHuXYVFV-RAZfU4k0",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPECPX1C7YabJ6Gzgqgw3qOo9ZCJLt7grSfLRKaHirLekbBSTLjJ9DnmhuKkxrCGk4Xsf_wDqaiJti3r1UJJEwSX0UkDMDJdRJ7bXdjZ6KnQh8atDQyBObRLbA-Xsnbz3NAknFEUq2ao4rE_1QXKu183NVnxcQftdC0TEHQNIqsMbWlVjJSVTcccfOa933zQp4Wo-g1SwwbMOc55Q8wSE7ebhg03-wKHe43VBSm4D5x9ZUnM-Jr1zyVdaYe_Br45_Cvaua03ous94",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrwpuWEjV-Wzfz1KZ-qbeS__igK2HQeMCFYhiLEnUWjM29V3Y_VwpxnYP48HSCljMHU-H4bPbj0wcojFuAM8MEAvN4pA0eUMQtZ2H91RbAj8xQtchFlqQla6gUrtW-J0Xwg-_O70kkOk-Pitq0nCnwAvwDgEWOgXawcRN3E5uhJCh7xnBe4HJm6xvtczDadPxJGg_HnqbKwWgBnZfQAlcSQRI-3YzcXbXErGWZqvdXR1ERgPA52Z5Cx2GezxqSrP6tqnMhitXlnU",
    ],
    alt: "Luxury Performance Coupe",
    specs: [
      { label: "Transmission", value: "Automatic", icon: "transmission" },
      { label: "Capacity", value: "2 Seats", icon: "seats" },
      { label: "Engine", value: "Petrol", icon: "fuel" },
      { label: "Performance", value: "0-100 in 3.2s", icon: "speed" },
    ],
    featureRow: [
      { label: "2 Seats", icon: "seats" },
      { label: "Automatic", icon: "transmission" },
      { label: "Petrol", icon: "fuel" },
    ],
    experience:
      "Unleash the raw power of precision engineering. This Luxury Performance Coupe is not just a car; it is a statement of aerodynamic mastery and high-revving exhilaration. Finished in a deep obsidian sheen with a hand-stitched leather cockpit, it offers an unparalleled connection to the asphalt, designed exclusively for those who demand uncompromising speed and prestige.",
    tabs: [
      { key: "overview", label: "Overview" },
      { key: "features", label: "Features" },
      { key: "requirements", label: "Requirements" },
      { key: "reviews", label: "Reviews" },
    ],
    tabContent: {
      overview: [
        "Ideal for executive arrivals, special occasions, and statement-making city routes.",
        "Includes concierge support, clean handoff, and premium-condition detailing before pickup.",
      ],
      features: [
        "Hand-stitched leather cockpit with focused driver ergonomics.",
        "Performance tuning built for fast, planted highway and city driving.",
      ],
      requirements: [
        "Valid driver's license and matching booking identity.",
        "Security hold and age verification may apply before handoff.",
      ],
      reviews: [
        "Guests consistently praise the response time, cleanliness, and thrill of the drive.",
        "Top fit for customers who care about brand impression as much as vehicle performance.",
      ],
    },
    host: {
      name: "Marco V.",
      meta: "Superhost • 50+ rentals",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBajzDBXDVucdFH_Y3t08a1QSIlzhzOW01mUxH2xRZOu-wGLCQfiDyYwHyrKFOXfQezBtTSfyrXy76mxVAc2H8pG9KDtjZnnCCFMI0woFgZGGS7T99SkQaRi-UuUQAjCwOVtt8LYi50etugLvITfjhkmRU2t7SzK3QOX6946MwPjTZYwdkOdnE0v2M5YHqvZ8ECrHtzdwZpcnyuQh37cH_zz6RnvWiwIvNXaHEIgkhtQH8anwlUcSxiJ7smnczViRS7gq0Ij2LuqH4",
      alt: "Verified host portrait",
    },
    booking: {
      estimatedTotal: "₦598,000",
      duration: "2 days",
    },
  },
  {
    slug: "premium-family-adventurer",
    name: "Premium Family Adventurer",
    title: "Premium Family Adventurer",
    price: "₦185,000",
    rating: "4.8",
    reviewCount: 96,
    badge: "Adventure Ready",
    badgeClassName: "bg-success/10 text-success",
    subtitle: "Spacious Comfort • 2023",
    summary:
      "A roomier premium option for airport transfers, family trips, and luggage-heavy weekends.",
    heroImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrwpuWEjV-Wzfz1KZ-qbeS__igK2HQeMCFYhiLEnUWjM29V3Y_VwpxnYP48HSCljMHU-H4bPbj0wcojFuAM8MEAvN4pA0eUMQtZ2H91RbAj8xQtchFlqQla6gUrtW-J0Xwg-_O70kkOk-Pitq0nCnwAvwDgEWOgXawcRN3E5uhJCh7xnBe4HJm6xvtczDadPxJGg_HnqbKwWgBnZfQAlcSQRI-3YzcXbXErGWZqvdXR1ERgPA52Z5Cx2GezxqSrP6tqnMhitXlnU",
    gallery: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrwpuWEjV-Wzfz1KZ-qbeS__igK2HQeMCFYhiLEnUWjM29V3Y_VwpxnYP48HSCljMHU-H4bPbj0wcojFuAM8MEAvN4pA0eUMQtZ2H91RbAj8xQtchFlqQla6gUrtW-J0Xwg-_O70kkOk-Pitq0nCnwAvwDgEWOgXawcRN3E5uhJCh7xnBe4HJm6xvtczDadPxJGg_HnqbKwWgBnZfQAlcSQRI-3YzcXbXErGWZqvdXR1ERgPA52Z5Cx2GezxqSrP6tqnMhitXlnU",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBcrwpuWEjV-Wzfz1KZ-qbeS__igK2HQeMCFYhiLEnUWjM29V3Y_VwpxnYP48HSCljMHU-H4bPbj0wcojFuAM8MEAvN4pA0eUMQtZ2H91RbAj8xQtchFlqQla6gUrtW-J0Xwg-_O70kkOk-Pitq0nCnwAvwDgEWOgXawcRN3E5uhJCh7xnBe4HJm6xvtczDadPxJGg_HnqbKwWgBnZfQAlcSQRI-3YzcXbXErGWZqvdXR1ERgPA52Z5Cx2GezxqSrP6tqnMhitXlnU",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDPECPX1C7YabJ6Gzgqgw3qOo9ZCJLt7grSfLRKaHirLekbBSTLjJ9DnmhuKkxrCGk4Xsf_wDqaiJti3r1UJJEwSX0UkDMDJdRJ7bXdjZ6KnQh8atDQyBObRLbA-Xsnbz3NAknFEUq2ao4rE_1QXKu183NVnxcQftdC0TEHQNIqsMbWlVjJSVTcccfOa933zQp4Wo-g1SwwbMOc55Q8wSE7ebhg03-wKHe43VBSm4D5x9ZUnM-Jr1zyVdaYe_Br45_Cvaua03ous94",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDimZZDfcXR4U-68wh-a5u0ia3X0aVmpgCoYqH-JFNysr55-Fn3F4JomM1JTmKRM1mRsta6-XXTTWzBmFWGbQqlIK95sn0zf8mGXg7DWNliIO07EKy1DujL3n8J6keWEbD55xTbOlfIrs4bnuwyOVmObXtcST-z8cS-hVMmgXFJa44optEwXewy3VxwcevPeK3nLNivjCzEWxPBmyPWHcxn-THmkZ7q8twEXCScCwtE8zHTmwevqnVcMzdIMCLHuXYVFV-RAZfU4k0",
    ],
    alt: "Family Adventure MPV",
    specs: [
      { label: "Transmission", value: "Automatic", icon: "transmission" },
      { label: "Capacity", value: "7 Seats", icon: "seats" },
      { label: "Powertrain", value: "Hybrid", icon: "electric" },
      { label: "Luggage", value: "4 Large Bags", icon: "suitcase" },
    ],
    featureRow: [
      { label: "7 Seats", icon: "seats" },
      { label: "Automatic", icon: "transmission" },
      { label: "Hybrid", icon: "hybrid" },
    ],
    experience:
      "Designed for families and group travelers who want premium comfort without losing practicality. The cabin prioritizes legroom, smooth ride quality, and luggage flexibility, making it ideal for airport pickups, resort transfers, and longer city-to-city drives.",
    tabs: [
      { key: "overview", label: "Overview" },
      { key: "features", label: "Features" },
      { key: "requirements", label: "Requirements" },
      { key: "reviews", label: "Reviews" },
    ],
    tabContent: {
      overview: [
        "Best suited for family routes, airport pickup groups, and weekend travel with more bags.",
        "A strong balance of premium feel, comfort, and practical carrying capacity.",
      ],
      features: [
        "Wide cabin layout, generous luggage room, and smoother long-drive comfort.",
        "Hybrid efficiency helps keep longer rental days more economical.",
      ],
      requirements: [
        "Valid driver's license and booking confirmation required before release.",
        "Extra driver details can be added during confirmation if needed.",
      ],
      reviews: [
        "Guests highlight the cleanliness, family comfort, and airport-transfer reliability.",
        "Frequently chosen by travelers who want stress-free room for both people and bags.",
      ],
    },
    host: {
      name: "Elena P.",
      meta: "Superhost • 35+ rentals",
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBajzDBXDVucdFH_Y3t08a1QSIlzhzOW01mUxH2xRZOu-wGLCQfiDyYwHyrKFOXfQezBtTSfyrXy76mxVAc2H8pG9KDtjZnnCCFMI0woFgZGGS7T99SkQaRi-UuUQAjCwOVtt8LYi50etugLvITfjhkmRU2t7SzK3QOX6946MwPjTZYwdkOdnE0v2M5YHqvZ8ECrHtzdwZpcnyuQh37cH_zz6RnvWiwIvNXaHEIgkhtQH8anwlUcSxiJ7smnczViRS7gq0Ij2LuqH4",
      alt: "Verified host portrait",
    },
    booking: {
      estimatedTotal: "₦370,000",
      duration: "2 days",
    },
  },
];

export function getVehicleBySlug(slug: string) {
  return vehicleCatalog.find((vehicle) => vehicle.slug === slug);
}

export function getVehicleBySlugOrFallback(
  slug: string,
  searchParams?: Record<string, string | string[] | undefined>,
) {
  const existingVehicle = getVehicleBySlug(slug);
  if (existingVehicle) {
    return existingVehicle;
  }

  const template = vehicleCatalog[0];
  const vehicleName = getFirstParam(searchParams?.vehicleName) ?? humanizeSlug(slug);
  const vehiclePrice = getFirstParam(searchParams?.vehiclePrice);
  const vehicleCategory = getFirstParam(searchParams?.vehicleCategory) ?? 'Premium Selection';
  const numericPrice = vehiclePrice ? Number(vehiclePrice) : null;
  const formattedPrice =
    numericPrice && Number.isFinite(numericPrice)
      ? formatNairaAmount(numericPrice)
      : template.price;
  const estimatedTotal =
    numericPrice && Number.isFinite(numericPrice)
      ? formatNairaAmount(numericPrice * 2)
      : template.booking.estimatedTotal;

  return {
    ...template,
    slug,
    name: vehicleName,
    title: vehicleName,
    price: formattedPrice,
    badge: vehicleCategory,
    subtitle: `${vehicleCategory} • WhatsApp Selection`,
    summary: `Selected from your WhatsApp conversation with PayanDrive. Review the vehicle details, continue to booking, and complete payment online.`,
    experience: `This vehicle was shortlisted for you through WhatsApp based on your travel purpose and budget. Continue through the booking steps below to confirm your trip and complete payment securely.`,
    alt: vehicleName,
    booking: {
      estimatedTotal,
      duration: template.booking.duration,
    },
  };
}

export function buildVehicleWhatsAppHref(vehicleName?: string) {
  const message = vehicleName
    ? `Hi PayanDrive, I want to book the ${vehicleName}. Can you help me with availability and pricing?`
    : whatsappDefaultMessage;

  return `https://wa.me/${whatsappPhoneNumber}?text=${encodeURIComponent(message)}`;
}

function getFirstParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function humanizeSlug(slug: string) {
  return slug
    .split("-")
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
