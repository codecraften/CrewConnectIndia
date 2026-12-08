export const CONTACT = {
  phoneDisplay: "+91 9327818480",
  phoneHref: "tel:+919327818480",
  whatsappNumber: "919327818480",
  whatsappHref: "https://wa.me/919327818480",
  deskHours: "Mon–Sat · 10:00–19:00 IST",
  serviceLine: "PAN INDIA",
  // location: "PAN INDIA",
} as const;

export const SERVICE_HUBS = [
  {
    code: "AMD",
    name: "Ahmedabad",
    note: "Dispatch headquarters for weddings, corporate events and exhibitions.",
  },
  {
    code: "GNR",
    name: "Gandhinagar",
    note: "Crew support for conventions, government events and campus programmes.",
  },
  {
    code: "BRC",
    name: "Vadodara",
    note: "Hospitality and front-of-house teams for weddings and cultural events.",
  },
  {
    code: "ST",
    name: "Surat",
    note: "Event crews for exhibitions, concerts and large-format gatherings.",
  },
] as const;

export const ENQUIRY_TYPES = [
  "Hire manpower",
  "Join as staff",
  "Available jobs",
  "Existing booking",
  "Something else",
] as const;

export const ENQUIRY_CITIES = [
  "Ahmedabad",
  "Jaipur",
  "Mumbai",
  "New Delhi",
  "Other city in India",
  "Outside India",
] as const;
