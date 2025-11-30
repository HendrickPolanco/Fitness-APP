import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './css/index.css'
import MyFitnessApp from './MyFitnessApp'
import {  MacrosCalcProvider } from './hooks/useMacrosCalc'
import { InputProvider } from './hooks/useInputProvider'
import { CalculateProvider } from './hooks/useCalculate'
import SeachMacrosProvider from './fromMyFitnessApp/SeachMacros'
import { ScannerBarcodeNutritionProductionProvider } from './fromMyFitnessApp/scannerBarcodeNutritionsProduct'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InputProvider>
    <CalculateProvider>
      <MacrosCalcProvider>

        
        <SeachMacrosProvider>

            <ScannerBarcodeNutritionProductionProvider>
                
                <MyFitnessApp/>

            </ScannerBarcodeNutritionProductionProvider>


        </SeachMacrosProvider>
      

      </MacrosCalcProvider>
    </CalculateProvider>
    </InputProvider>
    {/* <Dashboard/> */}
  </StrictMode>,
)
