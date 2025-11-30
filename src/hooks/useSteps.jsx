import React from 'react'
import { useState,useEffect } from 'react';
import { Presentation } from '../fromMyFitnessApp/Presentation';

const useSteps = (totalStep) => {

    
const [step,setStep] = useState(1);

const next = () => {
    setStep((prev)=> (prev < totalStep ? prev + 1 : prev) );

   

        // const textPresentation = document.querySelectorAll('.textPresentation')
        // textPresentation.forEach((element) => {
        //   element.classList.remove('opacity-0')
      
        //   element.classList.add('opacity-100','transition-opacity','duration-500' )
          
        // });

 
}

const back = () => setStep((prev) => (prev = prev + 1 ? prev - 1 : prev))



return{ step, next , back}

}

export default useSteps
