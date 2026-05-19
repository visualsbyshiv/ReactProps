import React from 'react'
import Left from './Left'
import Right from './Right'

const PageContant = (props) => {
  return (
    <div className=' py-3 px-18 h-[80vh] flex ' >
        <Left />
        <Right user={props.user} />
  
    </div>
  )
}

export default PageContant
