import { useState ,useEffect, createContext,
     useContext, useCallback,useMemo} from "react"
import { useCalculate } from "./useCalculate"
import { useInput } from "./useInputProvider"
import { useView } from "./useView"
import { useLocalStorageState } from "./useLocalStorageState"

const macrosCtx  = createContext(null)

export const MacrosCalcProvider = ({children}) => {

    const {results,
      handleShowDashboard,
      weight} = useCalculate()
    const {handleView} = useView()

    const macrosToGain = useMemo(() => ({
        calories: Math.round(results.toGain),
        protein: Math.round(weight * 2.2),
        carbohydrate: Math.round((results.toGain * 0.55) / 4),
        fat: Math.round((results.toGain * 0.30) / 9),
        hydrate: Math.round(weight * 35)
      }), [results.toGain, weight]);
    
      const macrosToLoss = useMemo(() => ({
        calories: Math.round(results.toLoss),
        protein: Math.round(weight * 2.2),
        carbohydrate: Math.round((results.toLoss * 0.40) / 4),
        fat: Math.round((results.toLoss * 0.20) / 9),
        hydrate: Math.round(weight * 35)
      }), [results.toLoss, weight]);
    
      const macrosToMaintenance = useMemo(() => ({
        calories: Math.round(results.toMaintenance),
        protein: Math.round(weight * 2.2),
        carbohydrate: Math.round((results.toMaintenance * 0.50) / 4),
        fat: Math.round((results.toMaintenance * 0.25) / 9),
        hydrate: Math.round(weight * 35)
      }), [results.toMaintenance, weight]);

    const [macros,setMacros] = useLocalStorageState("macros_current",{calories:0, protein:0, carbohydrate:0,fat:0, hydrate:0,});
    const [goal, setGoal] = useLocalStorageState("macros_goal",null); // 'gain' | 'loss' | 'maintenance' | null

    const patchMacros = useCallback((patch) => {
        setMacros(prev => ({...prev, ...patch}))
    }, []);

    // useEffect(() => {
    //     console.log(calories)
    // }, [calories])

    const handleGoals = useCallback((g) => {

        setGoal(g);
        if (g === 'maintenance') setMacros(macrosToMaintenance);
        else if (g === 'gain')   setMacros(macrosToGain);
        else if (g === 'loss')   setMacros(macrosToLoss);
        handleShowDashboard('dash')

      }, [macrosToGain, macrosToLoss, macrosToMaintenance]);
    
    
        return (

            <macrosCtx.Provider value={{handleGoals,macros,patchMacros}}>
                {children}
            </macrosCtx.Provider>
        )
    
    
}


export function useMacroCalc(){

    const ctx = useContext(macrosCtx)
    if(!ctx) throw new Error('useMacros have to be inside of macro Provider')
        return ctx;
} 