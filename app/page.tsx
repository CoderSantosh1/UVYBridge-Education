"use Client"
import IvyHero from "@/components/IvyHero";
import IvyAbout from "@/components/IvyAbout";
import IvyAcademics from "@/components/IvyAcademics";
import IvyFacilities from "@/components/IvyFacilities";
import IvyTestimonials from "@/components/IvyTestimonials";
import IvyGallery from "@/components/IvyGallery";
import IvyFAQs from "@/components/IvyFAQs";
import IvyContact from "@/components/IvyContact";
export default function Home() {
  return (
   <>
   <IvyHero />
   <IvyAbout />
   <IvyAcademics />
   <IvyFacilities />
   <IvyTestimonials />
   <IvyGallery />
   <IvyFAQs />
   <IvyContact />
   </>
  );
}
