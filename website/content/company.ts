// Who is behind Pravnya. Google weighs real, named people and a real address heavily for
// child-health topics. Every field is optional: sections render only once they're filled in.
// Never add people, titles or credentials that aren't real and agreed with the person.

export type Person = {
  name: string;
  role: string;
  /** One or two sentences: relevant experience or qualification. */
  bio?: string;
  /** Profile URL (e.g. LinkedIn), also used in structured data. */
  url?: string;
};

/** A short, personal note from the founder. Shown on /about and on home if filled.
 *  Leave `name` empty to show the generic "built by a parent" placeholder instead. */
export type Founder = {
  name: string;
  role: string;
  /** Path under /public — e.g. "/assets/about/founder.jpg". Omit until a real photo exists. */
  photoSrc?: string;
  /** 2–4 sentences in first person. Why Pravnya. */
  message: string;
  /** Profile URL (LinkedIn/Twitter). Optional. */
  url?: string;
};

export const company: {
  legalName?: string;
  /** Registered or postal address, one line per entry. */
  address?: string[];
  addressCountry?: "IN" | "AE";
  team: Person[];
  advisors: Person[];
  /** Company social profiles (LinkedIn, Instagram…), added to structured data. */
  profiles: string[];
  /** Founder note. Empty name = render the placeholder; fill to go live. */
  founder: Founder;
} = {
  legalName: "Pravnix Labs Pvt Ltd",
  team: [],
  advisors: [],
  profiles: [],
  founder: {
    name: "",
    role: "",
    message:
      "Pravnya was born from a simple belief — every child's progress matters, no matter how small a step may seem. We understand how overwhelming it can be for families to manage therapy sessions, developmental goals, everyday observations and questions about their child's future. We built Pravnya to bring these pieces together, so parents feel more informed, connected and supported through their child's own developmental journey. Because every step forward matters.",
  },
};
