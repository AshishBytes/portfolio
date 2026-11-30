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

const instagram = profileById("instagram");
const youtube = profileById("youtube");
const github = profileById("github");

export const instagramProfile = instagram;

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
  { label: "Profile", value: "Instagram portfolio" },
  { label: "Brand", value: site.brand },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Last updated", value: site.lastUpdated },
];

export const particulars = site.discordBotVerified
  ? [...particularRows, { label: "Discord bots", value: "Verified" }]
  : particularRows;

export type Reel = {
  id: string;
  title: string;
  href: string;
  label: string;
  date?: string;
  image?: string;
};

// Add only Ashish-owned Instagram reel URLs and approved labels here.
export const reels: readonly Reel[] = [];

export const enquiryMailto = `mailto:${site.email}?subject=${encodeURIComponent(`Hello from ${site.brand}`)}`;

export const sections = [
  { id: "particulars", label: "Particulars", index: "01" },
  { id: "reels", label: "Reels", index: "02" },
  { id: "platforms", label: "Platforms", index: "03" },
  { id: "enquiries", label: "Enquiries", index: "04" },
] as const;
