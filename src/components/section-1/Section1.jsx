import React from 'react'
import Navbar from './Navbar'
import PageContant from './pageContant'

const Section1 = (props) => {
console.log(props.user)
  return (
    <h1 className='h-screen  w-full' >
        <Navbar />
        <PageContant user={props.user} />
    </h1>
  )
}

export default Section1
