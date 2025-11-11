import React from 'react'
import { Link } from 'react-router-dom'
import Container from './Container'

const BreadCrumb = ({currentPageTitle}) => {
  return (
    <Container>
      <div className='w-full flex gap-3 mb-5'>
      <Link to={"/"} className='text-gray-400 hover:text-blue-700 duration-300'>Home</Link>
      <span>/</span>
      <p>{currentPageTitle}</p>
    </div>
    </Container>
  )
}

export default BreadCrumb
