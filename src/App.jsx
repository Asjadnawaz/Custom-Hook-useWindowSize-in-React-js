import React, { useEffect, useRef, useState } from 'react'
import useWindowSize from './Hooks/useWindowSize.jsx'

const App = () => {

  const resizeHook = useWindowSize();

  const h1ref = useRef(null);


  useEffect(() => {

    const counter = setInterval(() => {

      resizeHook.width > 786 ?
        h1ref.current.innerText = Number(h1ref.current.innerText) + 1
        :
        h1ref.current.innerText = Number(h1ref.current.innerText) - 1

    }, 1000)


    return () => clearInterval(counter)

  }, [resizeHook.width])




  return (
    <>
      <div className='h-screen flex flex-col items-center justify-center gap-6'>
        { resizeHook.width > 786 ? <h1 className='text-7xl font-bold text-green-500'>INCREMENT</h1> :
          <h1 className='text-7xl font-bold text-red-500 animate-pulse'>DECREMENT</h1 >}
        
      <h1 className='text-7xl font-bold text-center' ref={h1ref}>0</h1>
      </div>

    </>
  )
}

export default App