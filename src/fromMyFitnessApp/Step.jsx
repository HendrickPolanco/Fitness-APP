import React from 'react'
import useSteps from '../hooks/useSteps'
import {Presentation, Description, Description2} from './Presentation'
import  {Form}  from './Form'
// import {useShow} from '../hooks/useShow'

export const Step = () => {

    // const {open} = useShow()
    const {step, back, next} = useSteps(4)

  return (
    <div className=' sliderStepStyle'>

    <div className='stepStyle'> 
       {step === 1 &&< Presentation/>}
       {step === 2 && <Description/>}
       {step === 3 && <Description2/>}
       {step === 4 && <Form  />}
       <div className='button-content'>
       <button type="button" className='btn'  onClick={back}>back</button>
       <button type="button" className='btn' onClick={next  }>next</button>
       </div>

      
   </div>
   
</div>
  )
}


