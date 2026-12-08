import { photos, rooms, type MenuItem, type Room } from "./resort";

export type RoomListing = Room & { visible: boolean; amenities?: string[] };
export type MenuListing = MenuItem & { visible: boolean };
export type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  image: keyof typeof blogPhotos;
  publishedAt: string | null;
};

export const roomPhotos = { double: photos.double, single: photos.single };
export const blogPhotos = { hotel: photos.exterior, lake: photos.lake, crater: photos.crater, dining: photos.restaurant, room: photos.double };

export function roomHref(id: string) {
  return rooms.some((room) => room.id === id) ? `/rooms/${id}/` : `/rooms/detail/?room=${encodeURIComponent(id)}`;
}

export const postHref = (id: string) => `/blog/post/?post=${encodeURIComponent(id)}`;

export const starterPosts: BlogPost[] = [
  {
    id: "a-weekend-in-nakuru",
    title: "A weekend in Nakuru",
    excerpt: "Make time for the city centre, Hyrax Hill Museum and a morning at the lake.",
    body: "Start on Kenyatta Avenue, where you can walk through central Nakuru and stop for a meal. For an afternoon outing, head to Hyrax Hill Museum to see archaeological finds and walk through the prehistoric site.\n\nSet aside the next morning for Lake Nakuru National Park. Baboon Cliff is one of the park’s viewpoints, with a view across the lake and surrounding hills. Check the Kenya Wildlife Service website for current entry fees and hours before you leave.\n\nDriving in? Shik Park View Hotel offers free on-site self-parking. Call reception in advance if you expect to arrive after the listed check-in window.",
    image: "lake",
    publishedAt: "2026-12-08T08:00:00Z",
  },
  {
    id: "a-visit-to-menengai-crater",
    title: "A visit to Menengai Crater",
    excerpt: "Spend part of your stay at the rim of Nakuru’s volcanic caldera.",
    body: "Menengai lies north of Nakuru in the Great Rift Valley. The rim viewpoint looks over the caldera and the forest in its basin. Leave time for the drive up and bring a light layer for the exposed viewpoint.\n\nCheck with the Kenya Forest Service about access and on-site activities before setting out. If you have another afternoon in Nakuru, Hyrax Hill Museum offers a different view of the city and its history.",
    image: "crater",
    publishedAt: "2026-12-07T08:00:00Z",
  },
];
