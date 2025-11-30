import { createContext, useContext, useState } from "react";
import { useLocalStorageState } from "./useLocalStorageState";

const inputsCtx = createContext(null)

export const InputProvider = ({children}) => {

     const [weightInKg, setWeightInKg] = useLocalStorageState("inp_weightKg", "");   // Kg

     const [weightInLB, setWeightInLB] = useLocalStorageState("inp_weightLB", "");   // LL

      const [heightInCm, setHeightInCm] = useLocalStorageState("inp_heightCm", "");   // cm

      // feet and inch work together to make the calculate of height in feet
      const [heightInFeet, setHeightInFeet] = useLocalStorageState("inp_heightFt", "");  
      const [heightInInch,setheightInInch] = useLocalStorageState("inp_heightIn","")

      const [age, setAge]       = useLocalStorageState("inp_age","");
      const [gender, setGender] = useLocalStorageState("inp_gender",  "male");        // "male" | "female"
      const [activity, setActivity] = useLocalStorageState( "inp_activity", "sedentary"); // "sedentary" | ...
      // const [mCarb,setCarb] = useState( Number );
        // setCarb(mCarb)
      return (
        <inputsCtx.Provider value={{
          heightInCm,heightInFeet,heightInInch,
        setHeightInCm,setHeightInFeet,setheightInInch,
          
            weightInKg,weightInLB,
            setWeightInLB,setWeightInKg,

           age, gender, activity,
        setActivity, setAge, setGender,
        }}>
        {children}
        </inputsCtx.Provider>
      )
        
}

export function useInput(){
  const ctx = useContext(inputsCtx);
  if(!ctx) throw new Error("useinput should be inside of inputProvider")
    return ctx;
}