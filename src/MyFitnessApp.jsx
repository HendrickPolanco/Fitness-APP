
import { useEffect } from 'react'
import Dashboard from './fromMyFitnessApp/Dashboard'
import { Step } from './fromMyFitnessApp/Step'
import { CalculateProvider, useCalculate } from './hooks/useCalculate'
import { InputProvider } from './hooks/useInputProvider'

const APP_VERSION = "2025-11-05-0.6"
const MyFitnessApp = () => {


     const {viewDash,handleShowDashboard} = useCalculate()
    
     useEffect(() => {
      const stored = localStorage.getItem("onboard_version");
      if (stored !== APP_VERSION) {
        // 1) Forzar que arranque en Step
        try { localStorage.setItem("viewDash", JSON.stringify("step")); } catch {}
  
        // 2) (Opcional) Limpiar meta y macros para que no salte directamente
        //    Borra estas keys si actualmente te “salta” la intro:
        try { localStorage.removeItem("macros_goal"); } catch {}
        try { localStorage.removeItem("macros_current"); } catch {}
  
        // 3) (Opcional) 
        // try { localStorage.removeItem("inp_weightKg"); } catch {}
        // try { localStorage.removeItem("inp_weightLB"); } catch {}
        // try { localStorage.removeItem("inp_heightCm"); } catch {}
        // try { localStorage.removeItem("inp_heightFt"); } catch {}
        // try { localStorage.removeItem("inp_heightIn"); } catch {}
        // try { localStorage.removeItem("inp_age"); } catch {}
        // try { localStorage.removeItem("inp_gender"); } catch {}
        // try { localStorage.removeItem("inp_activity"); } catch {}
  
        // 4) Guarda la versión actual para no repetir este reset hasta el próximo deploy
        try { localStorage.setItem("onboard_version", APP_VERSION); } catch {}
        handleShowDashboard("step")
      }
    }, [handleShowDashboard]);
  return (
   <>
    

    <div className='bg-gradient min-h-dvhw-120 h-150 place-items-center  ' >
       
        
          {viewDash === 'step'?  <Step />  : <Dashboard/>} 
         
             
    </div>
    

    

    </>
  )
}

export default MyFitnessApp
