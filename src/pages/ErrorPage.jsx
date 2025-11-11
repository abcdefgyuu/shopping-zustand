import React from 'react'
import Container from '../component/Container'
import { Link } from 'react-router-dom'

const ErrorPage = () => {
  return (
    <section className='w-full h-screen flex justify-center items-center'>
      <div className='flex flex-col gap-5'>
        <h1 className='text-3xl font-bold'>404 Page Not Found</h1>
        <Link to={"/"} className='border border-black px-4 py-1 w-fit mx-auto'>Return to Home</Link>
      </div>
   </section>
  )
}

export default ErrorPage
