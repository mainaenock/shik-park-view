import type { Metadata } from "next";
import { attractions, photos } from "@/lib/resort";
import { EnquireBand, Feature, PageHero } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "Explore Nakuru",
  description: "Plan a visit to Lake Nakuru National Park, Menengai Crater or Hyrax Hill Museum.",
};

export default function AttractionsPage() {
  return (
    <>
      <PageHero label="Around Nakuru" title="Explore Nakuru" description="From the lakeshore to the crater rim, see what’s near the hotel." photo={photos.lake} />
      <div className="wrap section-space feature-stack">
        {attractions.map((attraction, index) => (
          <Feature key={attraction.name} photo={attraction.photo} label={attraction.type} title={attraction.name} reverse={index % 2 === 1}>
            <p>{attraction.description}</p>
            <div className="actions">
              <a className="button button-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attraction.mapQuery)}`}>View on Google Maps</a>
              {attraction.official && <a className="text-link" href={attraction.official}>Visitor information</a>}
            </div>
          </Feature>
        ))}
      </div>
      <EnquireBand />
    </>
  );
}
