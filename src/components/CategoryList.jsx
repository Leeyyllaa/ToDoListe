import { CATEGORIES } from "../categories";
import CategorySection from "./CategorySection";

export default function CategoryList() {
  return (
    <ul>
      {CATEGORIES.map(category => (
        <CategorySection key={category.id} category={category} />
      ))}
    </ul>
  );
}
