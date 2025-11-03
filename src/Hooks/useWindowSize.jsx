import React, { useEffect, useState } from 'react'

const useWindowSize = () => {
    
    let [value , setValue] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    })

    useEffect(() => {
        const handleSize = () => {
            setValue({
                width: window.innerWidth,
                height: window.innerHeight
            })
        }

        window.addEventListener('resize', handleSize)

    },[])

    return value

}

export default useWindowSize;