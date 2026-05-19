import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='  absolute h-full w-full top-0 left-0 p-8 flex flex-col justify-between ' >
                <h1 className='bg-white text-2xl h-10 w-10 rounded-full text-center justify-center items-center  '> {props.sr} </h1>
                <div>
                    <p className='text-xl leading-normal text-white '> Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque, officia aliquam reiciendis commodi facere pariatur!</p>
                 <div className='flex gap-1 mt-10 '>
                    <button style={{backgroundColor:props.color}} className=' px-5 py-2 rounded-full  text-white'> {props.tag} </button>
                
                    <button className='bg-sky-800 px-5 py-2 rounded-full text-white'><i className="ri-arrow-right-up-line "></i></button>
                </div>
                </div>
               

            </div>
  )
}

export default RightCardContent
