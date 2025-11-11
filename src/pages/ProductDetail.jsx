import React from 'react'
import { useParams } from 'react-router-dom';
import Container from '../component/Container';
import Rating from '../component/Rating';
import BreadCrumb from '../component/BreadCrumb';
import useProductStore from '../store/useProductStore';
import { use } from 'react';
import useCartStore from '../store/useCartStore';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { products } = useProductStore();
  const { productSlug } = useParams();
  const { carts, addToCart } = useCartStore();
  const currentProduct = products.find(product => product.slug == productSlug);
  //console.log(currentProduct)
  const handleAddCart = () => {
    const newItem = {
      id: Date.now(),
      productId: currentProduct.id,
      quantity: 1
    }
    addToCart(newItem)
  }

  const handleAddedBtn = (event) => {
    event.stopPropagation();
    toast.error("Item already added to cart");
  } 
  return (
    <Container>
      <BreadCrumb currentPageTitle="Product Detail" />
      <div className='border border-black p-3 md:p-10'>
        <div className='grid grid-cols-1 md:grid-cols-2'>
          <div className='md:col-span-1'>
            <img src={currentProduct.image} alt={currentProduct.title} className='w-2/5 block mx-auto mb-5 md:mb-0' />
          </div>
          <div className='md:col-span-1 flex flex-col items-start gap-5'>
            <h3 className='text-2xl font-bold'>{currentProduct.title}</h3>
            <span className='bg-gray-200 text-xs py-1 px-5'>{currentProduct.category}</span>
            <p>{currentProduct.description}</p>
            <Rating rate={currentProduct.rating.rate} />
            <div className='flex justify-between w-full items-center'>
              <p>$ {currentProduct.price}</p>
              {
                carts.find(cart => cart.productId === currentProduct.id) ?
                  (<button onClick={handleAddedBtn} className='border px-4 py-1 border-black text-sm text-white bg-black'>Added</button>) :
                  (<button onClick={handleAddCart} className='border px-4 py-1 border-black text-sm'>Add Cart</button>)
              }
            </div>
          </div>
        </div>
      </div>
    </Container>

  )
}

export default ProductDetail
