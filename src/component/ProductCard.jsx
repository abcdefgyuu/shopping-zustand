import React from 'react'
import Rating from './Rating'
import { Link, useNavigate } from 'react-router-dom'
import carts from '../data/carts'
import useCartStore from '../store/useCartStore'
import toast from 'react-hot-toast'

const ProductCard = (
  { product:
    {
      id,
      title,
      price,
      image,
    rating: { rate },
      slug,
    }
  }) => {
  const { carts, addToCart } = useCartStore();
  const navigate = useNavigate();

  const handleOpenDetail = () => {
    navigate(`/product-detail/${slug}`);
   }

  const handleAddCart = (event) => {
    event.stopPropagation();
    const newItem = {
      id: Date.now(),
      productId: id,
      quantity: 1
    };
    addToCart(newItem);
  }

  const handleAddedBtn = (event) => {
    event.stopPropagation();
    toast.error("Item already added to cart");
  }
  return (
    <div //to={`/product-detail/${id}`} 
      onClick={handleOpenDetail} className='border border-black p-5 flex flex-col justify-between items-start gap-5'>
      <img src={image} alt={title} className='h-40 mx-auto' />
      <p className='font-medium line-clamp-2'>{title}</p>
      <Rating rate={rate} />
      <div className=' w-full flex justify-between items-end'>
        <p>$ {price}</p>
        {
          carts.find(cart => cart.productId == id) ? (
            <button onClick={handleAddedBtn} className='border px-4 py-1 border-black text-sm text-white bg-black'>Added</button>
          ) :
            (
              <button onClick={handleAddCart} className='border px-4 py-1 border-black text-sm'>Add Cart</button>
            )
        }
      </div>
    </div>
  )
}

export default ProductCard

