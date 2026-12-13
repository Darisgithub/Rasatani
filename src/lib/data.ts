import type { Branch, Category, GalleryItem, Product } from "./types";
import {
  fallbackBranches,
  fallbackCategories,
  fallbackGallery,
  fallbackProducts,
} from "./catalog";

export async function getCatalog(): Promise<{ categories: Category[]; products: Product[] }> {
  return { categories: fallbackCategories, products: fallbackProducts };
}

export async function getBranches(): Promise<Branch[]> {
  return fallbackBranches;
}

export async function getGallery(): Promise<GalleryItem[]> {
  return fallbackGallery;
}