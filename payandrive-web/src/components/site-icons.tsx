export type IconName =
  | "arrow-back"
  | "menu"
  | "user"
  | "chat"
  | "close"
  | "arrow-right"
  | "arrow-forward"
  | "chevron-down"
  | "location"
  | "calendar"
  | "calendar-today"
  | "star"
  | "seats"
  | "transmission"
  | "fuel"
  | "bags"
  | "hybrid"
  | "bolt"
  | "shield"
  | "calendar"
  | "support"
  | "send"
  | "clock"
  | "check"
  | "search"
  | "phone"
  | "heart"
  | "share"
  | "car"
  | "ticket"
  | "tag"
  | "question"
  | "gear"
  | "electric"
  | "speed"
  | "suitcase"
  | "filter"
  | "person-pin"
  | "person"
  | "badge"
  | "cloud-upload"
  | "license"
  | "account-box"
  | "document"
  | "child-seat"
  | "wifi"
  | "group-add"
  | "check-circle"
  | "help"
  | "verified-user"
  | "history"
  | "cancel"
  | "wallet"
  | "bank"
  | "calendar-add"
  | "receipt"
  | "chat-bubble";

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const commonProps = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "menu":
      return (
        <svg {...commonProps}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "arrow-back":
      return (
        <svg {...commonProps}>
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
      );
    case "user":
      return (
        <svg {...commonProps}>
          <path d="M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path d="M5 20a7 7 0 0 1 14 0" />
        </svg>
      );
    case "chat":
      return (
        <svg {...commonProps}>
          <path d="M6 18.5c-1.7-1.4-3-3.8-3-6.5 0-4.4 4-8 9-8s9 3.6 9 8-4 8-9 8c-1.2 0-2.4-.2-3.5-.7L4 21l2-2.5Z" />
        </svg>
      );
    case "close":
      return (
        <svg {...commonProps}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case "phone":
      return (
        <svg {...commonProps}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.1 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8l-1.3 1.3a16 16 0 0 0 6.4 6.4l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5A2 2 0 0 1 22 16.9Z" />
        </svg>
      );
    case "arrow-right":
      return (
        <svg {...commonProps}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "arrow-forward":
      return (
        <svg {...commonProps}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg {...commonProps}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "location":
      return (
        <svg {...commonProps}>
          <path d="M12 21s6-5.3 6-11a6 6 0 1 0-12 0c0 5.7 6 11 6 11Z" />
          <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
        </svg>
      );
    case "star":
      return (
        <svg {...commonProps} fill="currentColor" stroke="none">
          <path d="m12 2.8 2.7 5.46 6.03.88-4.36 4.25 1.03 6-5.4-2.84-5.4 2.84 1.03-6-4.36-4.25 6.03-.88L12 2.8Z" />
        </svg>
      );
    case "seats":
      return (
        <svg {...commonProps}>
          <path d="M7 4v7a3 3 0 0 0 3 3h4" />
          <path d="M7 11H5a2 2 0 0 0-2 2v3" />
          <path d="M14 14h3a4 4 0 0 1 4 4v2" />
          <path d="M9 20v-3" />
          <path d="M17 20v-2" />
        </svg>
      );
    case "transmission":
      return (
        <svg {...commonProps}>
          <path d="M12 3v18" />
          <path d="M8 7h8" />
          <path d="M8 17h8" />
          <path d="M8 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z" />
          <path d="M16 17a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" />
        </svg>
      );
    case "fuel":
      return (
        <svg {...commonProps}>
          <path d="M6 20V6a2 2 0 0 1 2-2h6v16" />
          <path d="M14 9h2l2 2v7a2 2 0 0 1-4 0v-4h-2" />
        </svg>
      );
    case "bags":
      return (
        <svg {...commonProps}>
          <path d="M6 9h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
          <path d="M9 9V7a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case "hybrid":
    case "bolt":
      return (
        <svg {...commonProps}>
          <path d="M13 2 6 13h5l-1 9 7-11h-5l1-9Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...commonProps}>
          <path d="M12 3 5 6v6c0 4.2 2.6 8 7 9 4.4-1 7-4.8 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.7 1.7 3.3-3.4" />
        </svg>
      );
    case "calendar":
    case "calendar-today":
      return (
        <svg {...commonProps}>
          <path d="M7 3v3M17 3v3M4 9h16" />
          <rect x="4" y="5" width="16" height="15" rx="2" />
        </svg>
      );
    case "support":
      return (
        <svg {...commonProps}>
          <path d="M4 13a8 8 0 1 1 16 0" />
          <path d="M4 13v3a2 2 0 0 0 2 2h2v-5H6a2 2 0 0 0-2 2Z" />
          <path d="M20 13v3a2 2 0 0 1-2 2h-2v-5h2a2 2 0 0 1 2 2Z" />
          <path d="M12 21h3" />
        </svg>
      );
    case "send":
      return (
        <svg {...commonProps}>
          <path d="M3 11.5 20.5 4l-4 16-5.6-5.6L3 11.5Z" />
          <path d="M20.5 4 10.9 14.4" />
        </svg>
      );
    case "clock":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "check":
      return (
        <svg {...commonProps}>
          <path d="m5 12 4 4L19 6" />
        </svg>
      );
    case "search":
      return (
        <svg {...commonProps}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "heart":
      return (
        <svg {...commonProps}>
          <path d="m12 20-1.1-1C5.1 13.9 2 11 2 7.5A4.5 4.5 0 0 1 6.5 3 4.9 4.9 0 0 1 12 6.1 4.9 4.9 0 0 1 17.5 3 4.5 4.5 0 0 1 22 7.5c0 3.5-3.1 6.4-8.9 11.5L12 20Z" />
        </svg>
      );
    case "share":
      return (
        <svg {...commonProps}>
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="m8.6 10.7 6.8-3.4M8.6 13.3l6.8 3.4" />
        </svg>
      );
    case "car":
      return (
        <svg {...commonProps}>
          <path d="M5 16l1.5-5A3 3 0 0 1 9.4 9h5.2a3 3 0 0 1 2.9 2l1.5 5" />
          <path d="M3 16h18v3a1 1 0 0 1-1 1h-1v-2H5v2H4a1 1 0 0 1-1-1v-3Z" />
          <circle cx="7.5" cy="16.5" r="1.5" />
          <circle cx="16.5" cy="16.5" r="1.5" />
        </svg>
      );
    case "ticket":
      return (
        <svg {...commonProps}>
          <path d="M4 8a2 2 0 0 1 2-2h12v3a2 2 0 0 0 0 4v3H6a2 2 0 0 1-2-2V8Z" />
          <path d="M9 6v10" />
        </svg>
      );
    case "tag":
      return (
        <svg {...commonProps}>
          <path d="M20 10 11 19l-8-8V4h7l10 10Z" />
          <circle cx="7.5" cy="7.5" r="1" />
        </svg>
      );
    case "question":
      return (
        <svg {...commonProps}>
          <path d="M9.1 9a3 3 0 1 1 5.8 1c-.5 1-1.7 1.5-2.3 2.1-.4.4-.6.8-.6 1.9" />
          <path d="M12 17h.01" />
        </svg>
      );
    case "gear":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5h.1a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z" />
        </svg>
      );
    case "electric":
      return (
        <svg {...commonProps}>
          <path d="M13 2 6 13h5l-1 9 7-11h-5l1-9Z" />
          <path d="M7 7h2" />
        </svg>
      );
    case "speed":
      return (
        <svg {...commonProps}>
          <path d="M5 16a7 7 0 1 1 14 0" />
          <path d="m12 12 4-4" />
          <path d="M12 12h.01" />
        </svg>
      );
    case "suitcase":
      return (
        <svg {...commonProps}>
          <rect x="4" y="7" width="16" height="13" rx="2" />
          <path d="M9 7V5a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case "filter":
      return (
        <svg {...commonProps}>
          <path d="M4 6h16" />
          <path d="M7 12h10" />
          <path d="M10 18h4" />
        </svg>
      );
    case "person-pin":
      return (
        <svg {...commonProps}>
          <path d="M12 21s5-4.4 5-9a5 5 0 1 0-10 0c0 4.6 5 9 5 9Z" />
          <path d="M12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
        </svg>
      );
    case "person":
      return (
        <svg {...commonProps}>
          <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </svg>
      );
    case "badge":
      return (
        <svg {...commonProps}>
          <path d="M8 3h8l1 4-5 3-5-3 1-4Z" />
          <path d="M7 10v10l5-3 5 3V10" />
        </svg>
      );
    case "cloud-upload":
      return (
        <svg {...commonProps}>
          <path d="M7 18a4 4 0 1 1 .8-7.9A5 5 0 0 1 17.5 9a3.5 3.5 0 1 1 .5 7H7Z" />
          <path d="M12 10v8" />
          <path d="m9 13 3-3 3 3" />
        </svg>
      );
    case "license":
      return (
        <svg {...commonProps}>
          <rect x="4" y="5" width="16" height="14" rx="2" />
          <circle cx="9" cy="10" r="2" />
          <path d="M13 10h4M13 14h4M7 16h3" />
        </svg>
      );
    case "account-box":
      return (
        <svg {...commonProps}>
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <circle cx="12" cy="10" r="2.5" />
          <path d="M8 17a4 4 0 0 1 8 0" />
        </svg>
      );
    case "document":
      return (
        <svg {...commonProps}>
          <path d="M8 3h6l5 5v13H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
          <path d="M14 3v5h5" />
          <path d="M10 13h6M10 17h4" />
        </svg>
      );
    case "help":
      return (
        <svg {...commonProps}>
          <path d="M9.1 9a3 3 0 1 1 5.8 1c-.5 1-1.7 1.5-2.3 2.1-.4.4-.6.8-.6 1.9" />
          <path d="M12 17h.01" />
        </svg>
      );
    case "verified-user":
      return (
        <svg {...commonProps}>
          <path d="M12 3 5 6v6c0 4.2 2.6 8 7 9 4.4-1 7-4.8 7-9V6l-7-3Z" />
          <path d="m9.5 12 1.7 1.7 3.3-3.4" />
        </svg>
      );
    case "history":
      return (
        <svg {...commonProps}>
          <path d="M3 12a9 9 0 1 0 3-6.7" />
          <path d="M3 4v5h5" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case "cancel":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 9 6 6M15 9l-6 6" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...commonProps}>
          <path d="M4 7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
          <path d="M4 9h15" />
          <circle cx="15.5" cy="14" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "bank":
      return (
        <svg {...commonProps}>
          <path d="M4 10h16" />
          <path d="M6 10v8M10 10v8M14 10v8M18 10v8" />
          <path d="M3 20h18" />
          <path d="m12 4 8 4H4l8-4Z" />
        </svg>
      );
    case "calendar-add":
      return (
        <svg {...commonProps}>
          <path d="M7 3v3M17 3v3M4 9h16" />
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M12 12v6M9 15h6" />
        </svg>
      );
    case "receipt":
      return (
        <svg {...commonProps}>
          <path d="M7 3h10v18l-2-1-2 1-2-1-2 1-2-1-2 1V3h2" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    case "chat-bubble":
      return (
        <svg {...commonProps}>
          <path d="M5 18.5V20l3.1-1.6c1 .4 2.1.6 3.2.6 4.4 0 8-3 8-6.8s-3.6-6.8-8-6.8-8 3-8 6.8c0 1.8.8 3.4 2.5 4.8Z" />
        </svg>
      );
    case "child-seat":
      return (
        <svg {...commonProps}>
          <circle cx="10" cy="6.5" r="2.5" />
          <path d="M8 20v-5l-2-2.5a3 3 0 0 1 2.4-4.8h3.8a3 3 0 0 1 2.9 2.3l1.4 6h2.5" />
          <path d="M12.5 12.5 10 15" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...commonProps}>
          <path d="M5 9a11 11 0 0 1 14 0" />
          <path d="M8 12a6.5 6.5 0 0 1 8 0" />
          <path d="M11 15a2 2 0 0 1 2 0" />
          <circle cx="12" cy="18" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "group-add":
      return (
        <svg {...commonProps}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
          <circle cx="9.5" cy="7" r="3" />
          <path d="M19 8v6M16 11h6" />
        </svg>
      );
    case "check-circle":
      return (
        <svg {...commonProps} fill="currentColor" stroke="none">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-1.1 14.2-3.6-3.6 1.4-1.4 2.2 2.2 4.4-4.4 1.4 1.4Z" />
        </svg>
      );
    default:
      return null;
  }
}
