import type { Metadata } from "next";
import { attractions, resort } from "@/lib/resort";
import Gallery from "@/components/Gallery";
import { PageHero } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description: "See photos of the rooms, restaurant and building at Shik Park View Hotel in Nakuru.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero label="Gallery" title="A look around Shik Park View" description="See the hotel on Kenyatta Avenue, its rooms and dining spaces." />
      <section className="wrap section-space">
        <Gallery />
        <section className="photo-credits" id="photo-credits">
          <h2>Photo credits</h2>
          <p>Hotel photos are sourced from the property’s <a href={resort.gallery}>Travelocity photo gallery</a>. See more images on <a href={resort.google}>Google Hotels</a>.</p>
          <ul>
            {attractions.map(({ name, credit }) => <li key={name}><a href={credit.href}>{name}</a> by {credit.author} · <a href={credit.licenseHref}>{credit.license}</a> · Resized and cropped for display.</li>)}
          </ul>
        </section>
      </section>
    </>
  );
}
