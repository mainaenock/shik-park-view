import type { Metadata } from "next";
import Link from "next/link";
import { photos, resort } from "@/lib/resort";
import { Feature, PageHero } from "@/components/PageSections";
import DiningMenu from "@/components/DiningMenu";

export const metadata: Metadata = {
  title: "Dining",
  description: "Explore the restaurant and bar at Shik Park View Hotel in Nakuru.",
};

export default function DiningPage() {
  return (
    <>
      <PageHero
        label="Dining"
        title="Restaurant & bar"
        description="Dine at the hotel or stop for a drink on Kenyatta Avenue."
        photo={photos.restaurant}
      />
      <div className="wrap section-space">
        <div className="feature-stack">
          <Feature
            label="Restaurant"
            title="A table at Shik Park View"
            photo={photos.restaurant}
          >
            <p>Call ahead to ask about the current menu, dietary requirements, or a table for your group.</p>
            <div className="actions">
              <Link className="button button-primary" href="#menu">Browse sample menu</Link>
              <a className="text-link" href={resort.tel}>Call about dining</a>
            </div>
          </Feature>
          <Feature title="The bar" photo={photos.bar} reverse>
            <p>Stop by the on-site bar for a drink. Call the hotel for current opening hours.</p>
          </Feature>
        </div>
        <div className="info-panel">
          <div>
            <h3>Breakfast</h3>
            <p>Ask the restaurant about breakfast hours and whether your room rate includes breakfast.</p>
          </div>
        </div>
        <DiningMenu />
      </div>
    </>
  );
}
