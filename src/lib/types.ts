export type Category = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
};

export type ProductStatus = "in-season" | "limited" | "out-of-season";

export type Product = {
  id: number;
  name: string;
  slug: string;
  categoryId: number;
  categorySlug: string;
  categoryName: string;
  description: string;
  origin: string;
  unit: string;
  image: string;
  status: ProductStatus;
};

export type Branch = {
  id: number;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  mapsUrl: string;
  image: string;
};

export type GalleryItem = {
  id: number;
  imageUrl: string;
  caption: string;
  category: string;
};

export type InquiryType = "produk" | "kerja-sama" | "pemasokan" | "lainnya";
export type InquiryStatus = "new" | "in-progress" | "completed";

export type Inquiry = {
  id: number;
  name: string;
  company: string | null;
  email: string;
  phone: string;
  type: InquiryType;
  message: string;
  status: InquiryStatus;
  createdAt: string;
};

export const INQUIRY_TYPES: { value: InquiryType; label: string }[] = [
  { value: "produk", label: "Produk — Product question" },
  { value: "kerja-sama", label: "Kerja Sama — Partnership" },
  { value: "pemasokan", label: "Pemasokan — Supply request" },
  { value: "lainnya", label: "Lainnya — Other" },
];

export const INQUIRY_TYPE_LABELS: Record<InquiryType, string> = {
  produk: "Produk",
  "kerja-sama": "Kerja Sama",
  pemasokan: "Pemasokan",
  lainnya: "Lainnya",
};

export const INQUIRY_STATUSES: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];
