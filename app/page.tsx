import JRLNavBar from "@/components/JRLNavBar";
import JRLHero from "@/components/JRLHero";
import JRLServices from "@/components/JRLServices";
import JRLProcess from "@/components/JRLProcess";
import JRLTestimonials from "@/components/JRLTestimonials";
import JRLStandards from "@/components/JRLStandards";
import JRLFAQ from "@/components/JRLFAQ";
import JRLContact from "@/components/JRLContact";
import JRLFooter from "@/components/JRLFooter";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            name: "JRL Enterprises",
            description:
              "24/7 handyman and plumbing services across Toronto and the GTA. John fixes leaks, clogs, and home repairs in one visit.",
            telephone: "+1-647-716-0133",
            areaServed: [
              { "@type": "City", name: "Toronto" },
              { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
            ],
            openingHours: "Mo-Su 00:00-23:59",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5",
              reviewCount: "1",
            },
            priceRange: "$$",
          }),
        }}
      />
      <JRLNavBar />
      <main>
        <JRLHero />
        <JRLServices />
        <JRLProcess />
        <JRLTestimonials />
        <JRLStandards />
        <JRLFAQ />
        <JRLContact />
      </main>
      <JRLFooter />
    </>
  );
}
