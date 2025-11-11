import { use } from "react";
import CategoryBtn from "./CategoryBtn";
import Container from "./Container";
import useCategoryStore from "../store/useCategoryStore";

export default function () {
    const title = "Product Categories";
  const { categories } = useCategoryStore();
    return (
      <section id="category-section" className="p-5">
        <Container>
        <h1 className="text-sm text-gray-500 mb-2">{title}</h1>
        <div className="flex overflow-x-auto scrollbar-hide cat-btn-gp">
          {
            categories.map((category) => (
              <CategoryBtn key={category.id} category={category}/>
            ))
          }
        </div>
       </Container>
      </section>
    );
}
