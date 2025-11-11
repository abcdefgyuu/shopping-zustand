import React from 'react'
import ProductCard from './ProductCard'
import Container from './Container'
import useProductStore from '../store/useProductStore'
import useCategoryStore from '../store/useCategoryStore'
//import products from '../data/products'

const ProductSession = () => {
  const { products } = useProductStore();
  const { categories } = useCategoryStore();
  const currentCategory = categories.find((el) => el.isActive === true);
  //console.log(currentCategory);
  return (
    <section className='px-5 mt-5 mb-5'>
      <Container>
        <h1 className="text-sm text-gray-500 mb-2">Available Product List</h1>
        <div className='grid lg:grid-cols-3 sm:grid-cols-2 gap-5'>
          {
            products.filter((el) => currentCategory.name==="All" || el.category === currentCategory.name).map(product => <ProductCard
              key={product.id}
              product={product}
            />)
          }
        </div>
      </Container>
    </section>
  )
}

export default ProductSession
