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

export interface CategoryData {
  common: {
    site: {
      name: string;
      logo: string;
      metadataTitle: string;
      metadataDescription: string;
      contactButtonLabel: string;
    };
    navigation: { label: string; href: string; id: string }[];
    navigationLabels: { main: string; mobile: string };
    accessibility: {
      brandLabel: string;
      openMenu: string;
      closeMenu: string;
      ratingLabel: string;
      testimonialPages: string;
      testimonialPageLabel: string;
      galleryImageLabel: string;
      galleryDialogLabel: string;
      closeGallery: string;
      previousImage: string;
      nextImage: string;
    };
  };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    image: string;
    imageAlt: string;
    programs: {
      title: string;
      description: string;
      href: string;
      icon: HeroProgramIcon;
    }[];
  };
  about: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    images: { src: string; alt: string }[];
    paragraphs: string[];
    highlights: {
      titleLines: [string, string];
      icon: AboutHighlightIcon;
    }[];
  };
  academics: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    description: string;
    columns: {
      title: string;
      description: string;
      featured?: boolean;
      icon: AcademicIcon;
      programs: string[];
    }[];
  };
  facilities: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    description: string;
    items: { title: string; description: string; icon: FacilityIcon }[];
  };
  testimonials: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    description: string;
    items: {
      name: string;
      role: string;
      quote: string;
      image: string;
      rating: number;
    }[];
  };
  gallery: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    description: string;
    photos: { src: string; alt: string; featured?: boolean }[];
  };
  faqs: {
    eyebrow: string;
    titlePrefix: string;
    titleMiddle: string;
    titleAccent: string;
    description: string;
    image: string;
    imageAlt: string;
    items: { question: string; answer: string }[];
  };
  contact: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    description: string;
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    phoneLabel: string;
    emailLabel: string;
    form: {
      eyebrow: string;
      title: string;
      fields: {
        name: "name" | "phone" | "email";
        label: string;
        type: "text" | "tel" | "email";
        placeholder: string;
      }[];
      programLabel: string;
      programPlaceholder: string;
      programOptions: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      successTitle: string;
      successMessage: string;
      sendAnotherLabel: string;
      emailSubjectPrefix: string;
      programFallback: string;
    };
  };
  footer: {
    description: string;
    socials: { label: string; href: string; icon: SocialIcon }[];
    quickLinksTitle: string;
    linksLeft: { label: string; href: string }[];
    linksRight: { label: string; href: string }[];
    contactTitle: string;
    contacts: { lines: string[]; href?: string; icon: ContactIcon }[];
    copyright: string;
  };
}
