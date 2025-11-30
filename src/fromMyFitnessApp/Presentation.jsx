import { useTextAnimation } from '@/hooks/hook-animation/useTextAnimation';
import useSteps from '../hooks/useSteps';
import { useState } from 'react';
// import { AnimatedTextGenerate } from "@/components/ui/animated-textgenerate";
// import { motion } from 'framer-motion';

export const Presentation = () => {

// const {step} = useSteps()
    
    // useEffect(() => {
    //     const textPresentation = document.querySelectorAll('.textPresentation')
    //     textPresentation.forEach((element) => {
    //       element.classList.remove('opacity-0')
      
    //       element.classList.add('opacity-100','transition-opacity','duration-500' )
          
    //     });

    // }, [])
  // handleAnimacionForPresetation()
  const [text] = useState("Welcome")
  const displayText = useTextAnimation(text)
 
      
    return(
     
<div className='stepStyle'>

 {/* <h1 className={{animationDelay: `${120}ms`}}>Welcome!</h1> */}
           <h1 className='textPresentation '>{displayText}</h1>






        </div> 



      
    )
}

export const Description = () => {
  
    const [text] = useState("In this app, you can track the macros of every meal.")
      const displayText = useTextAnimation(text)
  
    return (
      <div className='stepStyle'>
       <h1 className='textPresentation'>{displayText}</h1>
      </div>
    )
  }

  export const Description2 = () =>{
   

        const [text] = useState("Please fill out the following form to get started.")
        const displayText = useTextAnimation(text)
   
    return(
       
      <div className='stepStyle'>
      <h2 className='textPresentation'>{displayText}</h2>
        </div>
    )
  }

