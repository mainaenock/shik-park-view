import type { Metadata } from "next";
import Link from "next/link";
import { photos, resort } from "@/lib/resort";
import { EnquireBand, Feature, PageHero } from "@/components/PageSections";

export const metadata: Metadata = {
  title: "The Hotel",
  description: "Get to know Shik Park View Hotel on Kenyatta Avenue in central Nakuru.",
};

export default function HotelPage() {
  return (
    <>
      <PageHero label="The hotel" title="On Kenyatta Avenue" description="A base in central Nakuru for a work trip, an overnight stop or a visit to the Rift Valley." photo={photos.exterior} />
      <div className="wrap section-space feature-stack">
        <Feature photo={photos.reception} label="Arrival" title="Reception & parking">
          <p>The front desk is staffed 24 hours a day and the hotel offers free self-parking. Call reception in advance if you expect to arrive after 6:00 pm.</p>
          <a className="text-link" href={resort.maps}>Get directions</a>
        </Feature>
        <Feature photo={photos.double} label="Stay" title="Make yourself at home" reverse>
          <p>Rooms have private bathrooms, free Wi-Fi, desks and satellite TV. Housekeeping is available daily.</p>
          <Link className="text-link" href="/rooms/">Explore rooms</Link>
        </Feature>
        <Feature photo={photos.restaurant} label="Dining" title="A table downstairs">
          <p>The hotel has a restaurant and drinks counter. Call to ask about opening hours or to plan a group meal.</p>
          <Link className="text-link" href="/dining/">Explore dining</Link>
        </Feature>
      </div>
      <EnquireBand />
    </>
  );
}
