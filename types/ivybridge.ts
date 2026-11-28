export interface LogoConfig {
  src: string;
  alt: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  children?: NavItem[];
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  lines: string[];
  href?: string;
}

/** Icon names used in data/ivybridge.json, mapped to SVGs inside each component */
export type HeroProgramIcon = "cap" | "ribbon";
export type AboutHighlightIcon = "mission" | "vision";
export type AcademicIcon = "cap" | "laurelBook" | "books";
export type FacilityIcon =
  | "library"
  | "labs"
  | "classroom"
  | "hostel"
  | "sports"
  | "health"
  | "cafeteria"
  | "club";
export type SocialIcon = "facebook" | "instagram" | "youtube" | "linkedin";
export type ContactIcon = "location" | "phone" | "email";
