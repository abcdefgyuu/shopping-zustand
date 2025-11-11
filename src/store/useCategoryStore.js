import { create } from "zustand";

const useCategoryStore = create((set) => ({
  categories : [
    { id: 0, isActive: true, name: "All" },
    { id: 1, isActive: false, name: "men's clothing" },
    { id: 2, isActive: false, name: "women's clothing" },
    { id: 3, isActive: false, name: "jewelery" },
    { id: 4, isActive: false, name: "electronics" }
  ],
  activeCategory: (categoryID) => set(
    (state) => ({
      categories: state.categories.map((el)=> el.id===categoryID ? {...el,isActive:true} : {...el,isActive:false})
    })
  ),
}));

export default useCategoryStore