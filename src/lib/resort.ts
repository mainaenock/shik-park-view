const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const resort = {
  name: "Shik Park View Hotel",
  address: "Kenyatta Avenue, Nakuru",
  phone: "+254 51 221 2345",
  tel: "tel:+254512212345",
  maps: "https://www.google.com/maps/search/?api=1&query=Shik+Park+View+Hotel%2C+Kenyatta+Avenue%2C+Nakuru%2C+Kenya",
  listing: "https://www.expedia.com/Nakuru-Hotels-SHIK-PARK-VIEW-HOTEL.h50879641.Hotel-Information",
  gallery: "https://www.travelocity.com/Nakuru-Hotels-SHIK-PARK-VIEW-HOTEL.h50879641.Hotel-Information",
  google: "https://www.google.co.ke/travel/hotels/entity/ChcI6ZCz8fvYyMhwGgsvZy8xdGdrZG5rOBAB",
};

export const resortMark = `${basePath}/brand/shik-park-view.webp`;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Stay", href: "/rooms/" },
  { label: "Dining", href: "/dining/" },
  { label: "Hotel", href: "/hotel/" },
  { label: "Explore", href: "/attractions/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Blog", href: "/blog/" },
];

export type Photo = { file: string; alt: string };

export const photos = {
  exterior: { file: "hotel-exterior", alt: "Shik Park View Hotel’s street-facing balconies and sign on Kenyatta Avenue" },
  reception: { file: "hotel-reception", alt: "Reception entrance at Shik Park View Hotel" },
  restaurant: { file: "hotel-restaurant", alt: "Wooden chairs and tables set with white linens in the hotel restaurant" },
  bar: { file: "hotel-bar", alt: "The drinks counter at Shik Park View Hotel" },
  double: { file: "double-room", alt: "Double room at Shik Park View Hotel with patterned bedding" },
  single: { file: "single-use-room", alt: "A bed with embroidered linens and a wooden headboard at Shik Park View Hotel" },
  lake: { file: "lake-nakuru", alt: "Lake Nakuru and the surrounding national park from Baboon Cliff" },
  crater: { file: "menengai-crater", alt: "A view across Menengai Crater near Nakuru" },
  hyrax: { file: "hyrax-hill", alt: "View of Nakuru from Hyrax Hill" },
} satisfies Record<string, Photo>;

export const rooms = [
  { id: "double-room", name: "Double Room", capacity: 2, guests: "2 guests", bed: "1 double bed", photo: photos.double, description: "A double bed for two, with a private bathroom, in-room Wi-Fi and a desk.", rate: 3200, inventory: 4 },
  { id: "double-room-single-use", name: "Double Room · Single Use", capacity: 1, guests: "1 guest", bed: "1 double bed", photo: photos.single, description: "A double room for one guest, with a private bathroom, satellite TV and a desk.", rate: 2800, inventory: 3 },
];

export type Room = (typeof rooms)[number];

export const roomAmenities = ["In-room Wi-Fi", "Private bathroom", "Satellite TV", "Free on-site parking"];

export const menu = [
  { id: "breakfast-eggs", name: "Eggs & toast", category: "Breakfast", description: "Eggs served with toast and a cup of tea.", price: 450 },
  { id: "beef-stew", name: "Beef stew", category: "Mains", description: "Beef stew with greens and your choice of rice or ugali.", price: 650 },
  { id: "vegetable-pilau", name: "Vegetable pilau", category: "Mains", description: "Spiced rice with vegetables and kachumbari.", price: 500 },
  { id: "kenyan-tea", name: "Kenyan tea", category: "Drinks", description: "Black tea served with or without milk.", price: 150 },
];

export type MenuItem = (typeof menu)[number];

export const attractions = [
  {
    name: "Lake Nakuru National Park",
    type: "Wildlife & birdwatching",
    description: "Take a game drive around the lake, visit the Baboon Cliff viewpoint and look for black and white rhinos in the park’s sanctuary.",
    mapQuery: "Lake Nakuru National Park Main Gate, Nakuru",
    official: "https://kws.go.ke/park/lake-nakuru-national-park/",
    photo: photos.lake,
    credit: { author: "Bjørn Christian Tørrissen", href: "https://commons.wikimedia.org/wiki/File:Lake-Nakuru-Baboon-Hill-View.JPG", license: "CC BY-SA 3.0", licenseHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  },
  {
    name: "Menengai Crater",
    type: "Great Rift Valley",
    description: "Visit the rim of this volcanic caldera north of Nakuru for views across the forest and crater. Kenya Forest Service publishes information about access and activities.",
    mapQuery: "Menengai Crater View Point, Nakuru",
    official: "https://www.kenyaforestservice.org/menengai-forest/",
    photo: photos.crater,
    credit: { author: "Faustinmutua", href: "https://commons.wikimedia.org/wiki/File:Menengai_crater.jpg", license: "CC BY-SA 4.0", licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
  {
    name: "Hyrax Hill Museum",
    type: "History & archaeology",
    description: "See archaeological finds and explore excavated settlement and burial sites at this National Museums of Kenya site just outside the city centre.",
    mapQuery: "Hyrax Hill Museum, Nakuru",
    official: "https://museums.or.ke/hyrax-hill-museum/",
    photo: photos.hyrax,
    credit: { author: "Judzie7", href: "https://commons.wikimedia.org/wiki/File:Nakuru_view_from_HYRAX.jpg", license: "CC BY-SA 4.0", licenseHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  },
];

export function imagePath(photo: Photo) {
  return `${basePath}/images/${photo.file}.webp`;
}
