import { profiles, site } from "@repo/config";

const platformOrder = ["instagram", "youtube", "github", "x", "linkedin", "email"] as const;

export const orderedProfiles = platformOrder
  .map((id) => profiles.find((profile) => profile.id === id))
  .filter((profile) => profile !== undefined);

function profileById(id: (typeof profiles)[number]["id"]) {
  const profile = profiles.find((entry) => entry.id === id);
  if (!profile) {
    throw new Error(`Missing social profile: ${id}`);
  }
  return profile;
}

const github = profileById("github");
const instagram = profileById("instagram");
const youtube = profileById("youtube");

export const heroChips = [instagram, youtube, github].map((profile) => ({
  id: profile.id,
  label: `${profile.label} ${profile.handle}`,
  href: profile.url,
}));

export const metrics = [
  { label: "Years building", value: site.metrics.yearsBuilding },
  { label: "Users reached", value: site.metrics.users },
  { label: "Servers", value: site.metrics.servers },
  { label: "Uptime", value: site.metrics.uptime },
] as const;

const particularRows: { label: string; value: string; href?: string }[] = [
  { label: "Practice", value: site.tagline },
  { label: "Brand", value: site.brand },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Last updated", value: site.lastUpdated },
];

export const particulars = site.discordBotVerified
  ? [...particularRows, { label: "Discord bots", value: "Verified" }]
  : particularRows;

export const destinations = [
  {
    id: "portfolio",
    kicker: "Engineering site",
    title: "Portfolio",
    detail: site.tagline,
    href: site.origin,
    visual: "photo" as const,
  },
  ...(site.blogLive
    ? [
        {
          id: "blog",
          kicker: "Writing",
          title: "Blog",
          detail: "Notes from the public site",
          href: `${site.origin}/blog`,
          visual: "grid" as const,
        },
      ]
    : []),
  {
    id: "github",
    kicker: "Source",
    title: "GitHub",
    detail: github.handle,
    href: github.url,
    visual: "grid" as const,
  },
];

export const featuredPlatform = instagram;
export const otherPlatforms = orderedProfiles.filter((profile) => profile.id !== "instagram");

export const enquiryMailto = `mailto:${site.email}?subject=${encodeURIComponent(`Hello from ${site.brand}`)}`;

export const sections = [
  { id: "particulars", label: "Particulars", index: "01" },
  { id: "destinations", label: "Destinations", index: "02" },
  { id: "platforms", label: "Platforms", index: "03" },
  { id: "contact", label: "Contact", index: "04" },
] as const;
