import type { Branch, Category, GalleryItem, Product } from "./types";

/**
 * Bundled fallback catalog so the public site always renders beautifully,
 * even if the database is unreachable. The seed script inserts the same
 * rows into PostgreSQL.
 */

export const fallbackCategories: Category[] = [
  {
    id: 1,
    name: "Buah Lokal",
    slug: "buah-lokal",
    description: "Sun-ripened fruit from our 18 partner orchards across Java, Lampung, and Bali.",
  },
  {
    id: 2,
    name: "Buah Impor",
    slug: "buah-impor",
    description: "Cold-chain imported fruit, cleared and graded at our packhouse in Bogor.",
  },
];

export const fallbackProducts: Product[] = [
  {
    id: 1,
    name: "Mangga Harum Manis",
    slug: "mangga-harum-manis",
    categoryId: 1,
    categorySlug: "buah-lokal",
    categoryName: "Buah Lokal",
    description:
      "Honey-sweet, fiberless mango picked at 90% maturity from Probolinggo orchards. The backbone of our signature cold-pressed blend.",
    origin: "Probolinggo, Jawa Timur",
    unit: "per kg",
    image: "/images/product-mango.jpg",
    status: "in-season",
  },
  {
    id: 2,
    name: "Buah Naga Merah",
    slug: "buah-naga-merah",
    categoryId: 1,
    categorySlug: "buah-lokal",
    categoryName: "Buah Lokal",
    description:
      "Deep-magenta red dragon fruit with high brix sweetness, grown on trellised rows along the Banyuwangi coast.",
    origin: "Banyuwangi, Jawa Timur",
    unit: "per kg",
    image: "/images/product-dragonfruit.jpg",
    status: "in-season",
  },
  {
    id: 3,
    name: "Alpukat Mentega",
    slug: "alpukat-mentega",
    categoryId: 1,
    categorySlug: "buah-lokal",
    categoryName: "Buah Lokal",
    description:
      "Butter-textured highland avocado with a clean, nutty finish. Graded for cafés — consistent ripeness in every crate.",
    origin: "Garut, Jawa Barat",
    unit: "per kg",
    image: "/images/product-avocado.jpg",
    status: "in-season",
  },
  {
    id: 4,
    name: "Jeruk Siam Madu",
    slug: "jeruk-siam-madu",
    categoryId: 1,
    categorySlug: "buah-lokal",
    categoryName: "Buah Lokal",
    description:
      "Low-acid sweet citrus from Malang highlands, pressed within hours of arrival for our best-selling morning juice.",
    origin: "Malang, Jawa Timur",
    unit: "per kg",
    image: "/images/product-citrus.jpg",
    status: "in-season",
  },
  {
    id: 5,
    name: "Nanas Madu Subang",
    slug: "nanas-madu-subang",
    categoryId: 1,
    categorySlug: "buah-lokal",
    categoryName: "Buah Lokal",
    description:
      "Golden honey pineapple with edible-soft core, harvested to order from volcanic slopes in Subang.",
    origin: "Subang, Jawa Barat",
    unit: "per piece",
    image:
      "https://images.pexels.com/photos/174672/pexels-photo-174672.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    status: "in-season",
  },
  {
    id: 6,
    name: "Pisang Cavendish",
    slug: "pisang-cavendish",
    categoryId: 1,
    categorySlug: "buah-lokal",
    categoryName: "Buah Lokal",
    description:
      "Export-grade Cavendish from Lampung estates, ripened in our own chambers for café-ready consistency.",
    origin: "Lampung, Sumatera",
    unit: "per comb",
    image:
      "https://images.pexels.com/photos/10899478/pexels-photo-10899478.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    status: "in-season",
  },
  {
    id: 7,
    name: "Stroberi Lembang",
    slug: "stroberi-lembang",
    categoryId: 1,
    categorySlug: "buah-lokal",
    categoryName: "Buah Lokal",
    description:
      "Hand-picked highland strawberries, delivered chilled within the same day. Limited daily allocation.",
    origin: "Lembang, Bandung Barat",
    unit: "per pack 250g",
    image:
      "https://images.pexels.com/photos/16500747/pexels-photo-16500747.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    status: "limited",
  },
  {
    id: 8,
    name: "Anggur Red Globe",
    slug: "anggur-red-globe",
    categoryId: 2,
    categorySlug: "buah-impor",
    categoryName: "Buah Impor",
    description:
      "Crisp, large-berry table grapes flown in cold chain. A staple for hotel buffets and fruit platters.",
    origin: "Import — Australia",
    unit: "per kg",
    image:
      "https://images.pexels.com/photos/39959321/pexels-photo-39959321.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    status: "in-season",
  },
  {
    id: 9,
    name: "Apel Fuji",
    slug: "apel-fuji",
    categoryId: 2,
    categorySlug: "buah-impor",
    categoryName: "Buah Impor",
    description:
      "Dense, super-crisp Fuji apples with honeyed sweetness, graded by size for retail and juicing.",
    origin: "Import — Aomori, Jepang",
    unit: "per kg",
    image:
      "https://images.pexels.com/photos/31558767/pexels-photo-31558767.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    status: "in-season",
  },
];

export const fallbackBranches: Branch[] = [
  {
    id: 1,
    name: "RasaTani Café Kemang",
    city: "Jakarta Selatan",
    address: "Jl. Kemang Raya No. 8, Bangka, Mampang Prapatan",
    phone: "+62 812-9000-1234",
    hours: "07.00 – 22.00 WIB",
    mapsUrl: "https://maps.google.com/?q=Jl.+Kemang+Raya+No.8,+Jakarta+Selatan",
    image: "/images/branch-cafe.jpg",
  },
  {
    id: 2,
    name: "RasaTani Café Cikajang",
    city: "Jakarta Selatan",
    address: "Jl. Cikajang No. 21, Kebayoran Baru",
    phone: "+62 813-9000-2345",
    hours: "07.00 – 21.00 WIB",
    mapsUrl: "https://maps.google.com/?q=Jl.+Cikajang+No.21,+Kebayoran+Baru,+Jakarta+Selatan",
    image:
      "https://images.pexels.com/photos/18721982/pexels-photo-18721982.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
  {
    id: 3,
    name: "RasaTani Café Dago",
    city: "Bandung",
    address: "Jl. Ir. H. Juanda No. 95, Coblong",
    phone: "+62 822-9000-3456",
    hours: "07.00 – 21.00 WIB",
    mapsUrl: "https://maps.google.com/?q=Jl.+Ir.+H.+Juanda+No.95,+Dago,+Bandung",
    image:
      "https://images.pexels.com/photos/34006322/pexels-photo-34006322.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  },
];

export const fallbackGallery: GalleryItem[] = [
  {
    id: 1,
    imageUrl: "/images/service-cafe.jpg",
    caption: "Cold-pressed bar at Kemang, first pour of the day",
    category: "café",
  },
  {
    id: 2,
    imageUrl: "/images/about-orchard.jpg",
    caption: "Dawn harvest with Pak Warta's orchard, Garut",
    category: "orchard",
  },
  {
    id: 3,
    imageUrl:
      "https://images.pexels.com/photos/32834444/pexels-photo-32834444.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Seasonal picks arriving at the packhouse",
    category: "supply",
  },
  {
    id: 4,
    imageUrl:
      "https://images.pexels.com/photos/16839663/pexels-photo-16839663.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Today's press, bottled for delivery partners",
    category: "café",
  },
  {
    id: 5,
    imageUrl: "/images/service-wholesale.jpg",
    caption: "Morning crate intake, graded by hand",
    category: "supply",
  },
  {
    id: 6,
    imageUrl:
      "https://images.pexels.com/photos/18988624/pexels-photo-18988624.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Garden corner at Cikajang, slow mornings",
    category: "café",
  },
  {
    id: 7,
    imageUrl:
      "https://images.pexels.com/photos/26743206/pexels-photo-26743206.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "The pantry wall at Dago — retail shelf picks",
    category: "café",
  },
  {
    id: 8,
    imageUrl:
      "https://images.pexels.com/photos/27173521/pexels-photo-27173521.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    caption: "Weekly sourcing walk with our partner farmers",
    category: "orchard",
  },
];
