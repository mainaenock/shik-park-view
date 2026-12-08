import Link from "next/link";
import { MapPin, CircleParking, Utensils, BedDouble } from "lucide-react";
import { photos, resort } from "@/lib/resort";
import HomeHero from "@/components/HomeHero";
import ResortPhoto from "@/components/ResortPhoto";
import { EnquireBand, Feature } from "@/components/PageSections";

const stories = [
  { id: "rooms", title: "Stay in Nakuru", label: "Rooms", body: "Choose a double room for one or two guests.", photo: photos.double, href: "/rooms/", action: "Explore rooms" },
  { id: "dining", title: "Restaurant & bar", label: "Dining", body: "Sit down for a meal or a drink at the hotel.", photo: photos.restaurant, href: "/dining/", action: "Explore dining" },
  { id: "attractions", title: "Out and about", label: "Around Nakuru", body: "Visit Lake Nakuru National Park, Menengai Crater and Hyrax Hill Museum.", photo: photos.lake, href: "/attractions/", action: "Explore Nakuru" },
];

export default function Home() {
  return (
    <>
      <HomeHero />
      <div className="quick-facts">
        <div className="wrap facts-inner">
          <a href={resort.maps}><MapPin aria-hidden="true" /> Kenyatta Avenue, Nakuru</a>
          <Link href="/rooms/"><BedDouble aria-hidden="true" /> Double rooms</Link>
          <Link href="/hotel/"><CircleParking aria-hidden="true" /> Free parking</Link>
          <Link href="/dining/"><Utensils aria-hidden="true" /> Restaurant & bar</Link>
        </div>
      </div>
      <div className="wrap section-space">
        <Feature id="welcome" photo={photos.exterior} label="The hotel" title="A stay in the heart of Nakuru">
          <p>Stay on Kenyatta Avenue, close to Nakuru’s shops and restaurants. Shik Park View Hotel has an on-site restaurant, free Wi-Fi and a front desk staffed around the clock.</p>
          <Link href="/hotel/" className="text-link">Explore the hotel</Link>
        </Feature>
      </div>
      <section className="tinted section-space">
        <div className="wrap">
          <div className="section-heading"><p className="eyebrow">Your visit</p><h2>Make a day of it</h2></div>
          <div className="card-grid">
            {stories.map((story) => (
              <article id={story.id} className="story-card" key={story.id}>
                <Link className="card-photo" href={story.href} aria-label={story.action}><ResortPhoto photo={story.photo} sizes="(max-width: 760px) 100vw, 33vw" /></Link>
                <div className="card-copy">
                  <p className="eyebrow">{story.label}</p>
                  <h3>{story.title}</h3>
                  <p>{story.body}</p>
                  <Link className="text-link" href={story.href}>{story.action}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <div id="contact"><EnquireBand /></div>
    </>
  );
}
