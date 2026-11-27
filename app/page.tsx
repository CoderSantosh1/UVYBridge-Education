"use Client"
import IvyHero from "@/components/IvyHero";
import IvyAbout from "@/components/IvyAbout";
import IvyAcademics from "@/components/IvyAcademics";
import IvyFacilities from "@/components/IvyFacilities";
import IvyTestimonials from "@/components/IvyTestimonials";
import IvyGallery from "@/components/IvyGallery";
import IvyFAQs from "@/components/IvyFAQs";
import IvyContact from "@/components/IvyContact";
import IvyPageEffects from "@/components/IvyPageEffects";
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
   {/* Last, so its effect runs after every section has hydrated */}
   <IvyPageEffects />
   </>
  );
}
