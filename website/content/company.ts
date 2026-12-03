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

/** A person behind Pravnya shown in the founder section.
 *  Leave `name` empty on every entry to render the generic placeholder. */
export type Founder = {
  name: string;
  role: string;
  /** Path under /public — e.g. "/assets/about/shilpa.jpg". Omit until a real photo exists. */
  photoSrc?: string;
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
  /** The founder story shown on /about. `people: []` or every name empty → placeholder. */
  founders: {
    /** Shared message above the signatures. 2–5 short sentences, first person plural. */
    message: string;
    people: Founder[];
  };
} = {
  legalName: "Pravnix Labs Pvt Ltd",
  team: [],
  advisors: [],
  profiles: [],
  founders: {
    message:
      "Pravnya was born in our own home. Between us — a mother and an aunt — we help bring up a child on the autism spectrum. We lived the scattered therapy notes, the IEP goals we kept forgetting between sessions, the small moments we wanted to hold onto. We built Pravnya so other families wouldn't have to rebuild the story from memory every time someone asks how their child is doing. Because every step forward matters.",
    people: [
      { name: "Shilpa Rai", role: "Mother" },
      { name: "Rekha Roy", role: "Aunt, raising a child on the autism spectrum" },
    ],
  },
};
