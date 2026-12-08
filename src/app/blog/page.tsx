import type { Metadata } from "next";
import { BlogListing } from "@/components/ResortBlog";
import { PageHero } from "@/components/PageSections";
import { photos } from "@/lib/resort";

export const metadata: Metadata = {
  title: "Blog",
  description: "Ideas for a stay in Nakuru, from Shik Park View Hotel.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero label="Blog" title="Stories from Nakuru" description="Ideas for your stay and a few ways to spend your time in Nakuru." photo={photos.exterior} />
      <section className="wrap section-space" aria-label="Blog posts"><BlogListing /></section>
    </>
  );
}
