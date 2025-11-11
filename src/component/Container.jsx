import React from 'react'

const Container = ({children}) => {
  return (
    <div className='w-[92%] md:w-[720px] lg:w-[960px] xl:w-[1200px] mx-auto'>
      {children}
    </div>
  )
}

export default Container
