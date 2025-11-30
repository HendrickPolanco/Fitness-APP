import React, { useEffect, useState } from 'react'

export const useTextAnimation = (text) => {

       
        const [TextIndex,setTextIndex] = useState(0);

        useEffect(() => {
            if(TextIndex >= text.length) return;

            const timingGeneration = setTimeout(() => {

                setTextIndex(TextIndex + 1)
                
            }, 90);
            return ()=> clearTimeout(timingGeneration)
        }, [TextIndex,text])


  return text.slice(0, TextIndex);
}


