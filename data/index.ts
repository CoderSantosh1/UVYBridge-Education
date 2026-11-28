import ivybridgeData from "./ivybridge.json";

export type RawIvybridgeData = typeof ivybridgeData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

const sec = ivybridgeData.IvybridgeEducation.sections;

export type IvybridgeBrandData = typeof sec.Brand.variants.IvybridgeBrand1;
export type IvybridgeHeaderData = typeof sec.Header.variants.IvybridgeHeader1;
export type IvybridgeHeroData = typeof sec.Hero.variants.IvybridgeHero1;
export type IvybridgeAboutData = typeof sec.AboutSection.variants.IvybridgeAbout1;
export type IvybridgeAcademicsData = typeof sec.Academics.variants.IvybridgeAcademics1;
export type IvybridgeFacilitiesData = typeof sec.Facilities.variants.IvybridgeFacilities1;
export type IvybridgeTestimonialData = typeof sec.Testimonial.variants.IvybridgeTestimonial1;
export type IvybridgeGalleryData = typeof sec.Gallery.variants.IvybridgeGallery1;
export type IvybridgeFaqsData = typeof sec.Faqs.variants.IvybridgeFaqs1;
export type IvybridgeContactData = typeof sec.Contact.variants.IvybridgeContact1;
export type IvybridgeFooterData = typeof sec.Footer.variants.IvybridgeFooter1;

export const site = {
  brand: sec.Brand.variants.IvybridgeBrand1,
  navbar: sec.Header.variants.IvybridgeHeader1,
  hero: sec.Hero.variants.IvybridgeHero1,
  about: sec.AboutSection.variants.IvybridgeAbout1,
  academics: sec.Academics.variants.IvybridgeAcademics1,
  facilities: sec.Facilities.variants.IvybridgeFacilities1,
  testimonial: sec.Testimonial.variants.IvybridgeTestimonial1,
  gallery: sec.Gallery.variants.IvybridgeGallery1,
  faqs: sec.Faqs.variants.IvybridgeFaqs1,
  contact: sec.Contact.variants.IvybridgeContact1,
  footer: sec.Footer.variants.IvybridgeFooter1,
};

export default ivybridgeData;
