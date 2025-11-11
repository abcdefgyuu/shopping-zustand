import React from 'react'
import useCategoryStore from '../store/useCategoryStore'


const CategoryBtn = ({ category: { id, isActive, name } }) => {
  const { activeCategory } = useCategoryStore();
  const handleActive = () => activeCategory(id);
  return (
    <button onClick={handleActive} className={`px-4 py-2 cursor-pointer text-nowrap border border-black me-2 ${isActive && "bg-black text-white"}`}>{name}</button>
  )
}

export default CategoryBtn
