import React from 'react'
import Container from '../component/Container'
import BreadCrumb from '../component/BreadCrumb'
import CartSession from '../component/CartSession'

const MyCart = () => {
  return (
    <Container>
      <BreadCrumb currentPageTitle="My Cart"></BreadCrumb>
      <CartSession/>
    </Container>
  )
}

export default MyCart
