import { useMemo, createContext, useContext, useState,useCallback } from "react";
import { useInput } from "./useInputProvider";
import { number } from "framer-motion";
import { useLocalStorageState } from "./useLocalStorageState";



export const genderADJ = { male: 5, female: -161 };
export const FactorActivity = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  intense: 1.725,
  veryIntense: 1.9,
};
const resultsCtx = createContext(null)

const round = (n, d = 0) => Math.round((n ?? 0) * 10 ** d) / 10 ** d;

export const CalculateProvider = (
  {children}
  ) => {

    //  const [viewDash, setDash] = useState('step')
   

    const {
      weightInKg,weightInLB,
      heightInCm,heightInFeet,heightInInch,
      age,gender,activity} = useInput()

      const weight = useMemo(() => {
        const kgDirect = Number(weightInKg) || 0;
        const kgFromLb = Number(weightInLB)  * 0.45359237 || 0;
        return kgDirect || kgFromLb; //prioriza kg
      }, [weightInKg,weightInLB]);

      const height = useMemo(() => {
        const cmDirect =Number(heightInCm) || 0 ;
        const totalInches = (Number(heightInFeet) || 0) * 12 + (Number(heightInInch) || 0);
        const cmFromFeet = totalInches ? totalInches * 2.54 : 0;
        return cmDirect || cmFromFeet;

      }, [heightInCm,heightInFeet,heightInInch]);

  // inicializa números en 0 para evitar undefined/NaN
    
  const tmb = useMemo(() => {
   
    
    const a = Number(age) || 0;
    const adj = genderADJ[gender] ?? 0;

    return 10 * weight + 6.25 * height - 5 * a + adj
    
    ; // Mifflin–St Jeor
  }, [weight,height]);

  const maintenance = useMemo(() => {
    const mult = FactorActivity[activity] ?? 1;
    return tmb * mult;
  }, [tmb, activity]);

  
  

  const results = useMemo(() => ({
    toMaintenance: round(maintenance, 1),
    toLoss: round(maintenance * 0.8, 1),
    toGain: round(maintenance * 1.15, 1),


      // protein
      // proteinMaintenance: round(weight * 0.8),
      // to gain and loss weight
      // proteinTolossAndGain: round(weight * 2.2),
  
      //carnohydrate
      // toLossCarbohydrate: toLoss * 0.40 / 4,
      // toGainCarbohydrate: toGain * 0.55 / 4,
  
      // fat
      // 25% fat
      // toMaintenanceFat: calories.toMaintenance 
      
  }), [maintenance,weight]);

 

  // mCarb = results.toMaintenance * 0.50 / 4
  // console.log({mCarb})

      
     
      
  // const handlegoals = useCallback((option) => {

    
  //     if(option === 1) {
        
  //      console.log({calories})
       
  //       setCalories(results.toMaintenance) 
  //     };
  //     if(option === 2){
  //       setCalories(results.toLoss)
  //       console.log({calories})
  //     }
  //     if(option === 3){
  //       setCalories(results.toGain)
  //       console.log({calories})
  //     }

      
  // }, [results]);



  //grasa
  const [viewDash, setDash] = useLocalStorageState('step')
  const handleShowDashboard = useCallback((changeView) => {
    setDash(changeView)
  }, [setDash]);
    
  return (
    <resultsCtx.Provider value={{maintenance, tmb,results,weight,height,
      handleShowDashboard,
    viewDash,
    }}>
        {children}
    </resultsCtx.Provider>
  )
    
    
    // valores
    // age, weight, height, gender, activity,
    // tmb, maintenance, results,

    // calories,
    // // setters
    // setCalories,setAge, setHeight, setWeight, setGender, setActivity,

    // //function
    // handlegoals,
  
};

export function useCalculate (){
  const ctx = useContext(resultsCtx)
  if(!ctx) throw new Error("useCalculate have to be inside od calculateProvider");
  return ctx;
}