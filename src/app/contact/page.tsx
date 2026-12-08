import type { Metadata } from "next";
import { MapPin, Phone, CalendarDays, CircleParking } from "lucide-react";
import { photos, resort } from "@/lib/resort";
import { PageHero } from "@/components/PageSections";
import ResortPhoto from "@/components/ResortPhoto";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description: "Get directions to Kenyatta Avenue in Nakuru, call Shik Park View Hotel or check room availability online.",
};

const questions = [
  { question: "How do I book a room?", answer: "Call the hotel to enquire about your dates and room preference. You can also check dates and rates on Expedia." },
  { question: "What time is check-in and check-out?", answer: "Check-in is listed from 2:00 to 6:00 pm and check-out is before 10:00 am. Contact reception in advance if you plan to arrive later." },
  { question: "Can I visit for dining?", answer: "Call reception for restaurant hours and table enquiries." },
  { question: "Can I park at the hotel?", answer: "The property lists free on-site self-parking." },
  { question: "Are the upper floors accessible by lift?", answer: "The property listing says upper floors are accessible by stairs. Call to discuss your access needs before visiting." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero label="Contact & directions" title="Plan your visit" description="Find us on Kenyatta Avenue in central Nakuru. Call the hotel to ask about stays or dining." />
      <div className="wrap section-space">
        <section className="contact-grid" aria-label="Contact information">
          <div className="contact-panel">
            <h2>Get in touch</h2>
            <div className="contact-row"><Phone aria-hidden="true" /><div><h3>Hotel phone</h3><a href={resort.tel}>{resort.phone}</a></div></div>
            <div className="contact-row"><MapPin aria-hidden="true" /><div><h3>Address</h3><p>{resort.address}, Kenya</p><a className="text-link" href={resort.maps}>Get directions</a></div></div>
            <div className="contact-row"><CalendarDays aria-hidden="true" /><div><h3>Room availability</h3><a className="text-link" href={resort.listing}>View dates and rates on Expedia</a></div></div>
            <div className="contact-row"><CircleParking aria-hidden="true" /><div><h3>Parking</h3><p>Free on-site self-parking</p></div></div>
          </div>
          <div className="contact-image">
            <ResortPhoto photo={photos.exterior} sizes="(max-width: 760px) 100vw, 50vw" />
            <a className="button button-gold" href={resort.maps}><MapPin size={19} aria-hidden="true" /> Open in Google Maps</a>
          </div>
        </section>
        <section id="faq" className="faq">
          <div className="section-heading"><h2>Before you arrive</h2></div>
          {questions.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </section>
      </div>
    </>
  );
}
