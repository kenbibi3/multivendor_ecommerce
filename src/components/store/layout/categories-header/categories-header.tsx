import { getAllCategories } from "@/queries/category";
import { getAllOfferTags } from "@/queries/offer-tag";
import CategoriesHeaderContainer from "./container";

export default async function CategoriesHeader() {
  // Fetch all categories
  const categories = await getAllCategories();

  // Fetch all offer tags
  const offerTags = await getAllOfferTags();
  return (
    <div className="w-full pt-2 pb-3 px-0 bg-gradient-to-r from-fuchsia-500 to-purple-600 grid">
      <CategoriesHeaderContainer
        categories={categories}
        offerTags={offerTags}
      />
    </div>
  );
}