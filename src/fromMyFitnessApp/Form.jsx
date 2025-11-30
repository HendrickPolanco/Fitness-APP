import {useCalculate} from "../hooks/useCalculate"; // no necesitas importar genderADJ/FactorActivity aquí
import { useState } from "react";
import { useInput } from "../hooks/useInputProvider";
import { useMacroCalc } from "../hooks/useMacrosCalc";
import { useView } from "@/hooks/useView";
import Dashboard from "./Dashboard";

export const Form = () => {
 

  const { 
    heightInCm,heightInFeet,heightInInch,
    setHeightInCm,setHeightInFeet,setheightInInch,

    weightInKg,weightInLB,
    setWeightInLB,setWeightInKg,

     age, gender, activity,
     setAge, setGender, setActivity,} = useInput()
   
    const {results,maintenance, tmb} = useCalculate();
      const {handleGoals} = useMacroCalc()
      const [show,setShow] = useState(true);
      const [showOptionHeight,setShowOptionHeight] = useState(true);

      const [changeInputOptionWeight,setchangeInputOptionWeight] = useState("kg");
      const HandleClickchangeInputWeight = (changeInputWeight) => {
        setchangeInputOptionWeight(changeInputWeight)
      }
        const [changeInputOptionHeight,setchangeInputOptionHeight] = useState("feet");
      const HandleClickchangeInputHeight = (changeInputheight) => {
        setchangeInputOptionHeight(changeInputheight)
      }
      

  return (
    <div className="h-auto p-10 ">
      <h1 className="font-bold text-3xl">Form</h1>

    <div className=" flex flex-col mt-10 gap-3" >
    <label className="labelFromInputChangeOption ">
        <span>Weight :
         
        </span>

        <div className="flex">
        { changeInputOptionWeight === "kg" &&
          <div className="DivInputChangeOption">
              <input
          type="number"
          className="w-15 border-2 border-white rounded-sm"
          value={weightInKg}
            onChange={(e) => setWeightInKg(Number(e.target.value) || 0)}
            placeholder="kg"
            />
           
            
           {/* <p className="font-bold">kg</p> */}
           
          </div>
          
        }
          {changeInputOptionWeight == "lb" &&
            <div className="DivInputChangeOption">
                <input
                className="w-15 border-2 border-white rounded-sm"
          type="number"
          value={weightInLB}
          onChange={(e) => setWeightInLB(Number(e.target.value) || 0)}
          placeholder="lb"
        />
            {/* <p className="font-bold">lb</p> */}
          
            </div>
          }
          
         
          {show &&
          <button type="button" className="btnFromInput ml-3" onClick={()=>{HandleClickchangeInputWeight("lb") ; setShow(false)}}>
            <img src="./img/replaceIcon.svg" alt="" className="h-6 " />
           </button>

              }
            {!show &&
            <button type="button" className="btnFromInput ml-3" onClick={()=>{HandleClickchangeInputWeight("kg") ; setShow(true)}} >
            <img src="./img/replaceIcon.svg" alt="" className="h-6 " />
              
              </button> 
       
            }
             

             </div>
      </label>
      

      <label className="labelFromInputChangeOption ">
        <span>Height :
            </span>

            <div className="flex flex-row gap-3.5 ">
        { changeInputOptionHeight === "feet" &&
          <div className="DivInputChangeOption">
              <input
          type="number"
          className="inputFeet"
          value={heightInFeet}
            onChange={(e) => setHeightInFeet(Number(e.target.value) || 0)}
            placeholder="feet"
            />
            <p>'</p>
            <input
          type="number"
          className="inputFeet"
          value={heightInInch}
            onChange={(e) => setheightInInch(Number(e.target.value) || 0)}
            placeholder="inch"
            />
            
            {/* <p className="font-bold">ft</p> */}
          </div>
          
        }


          {changeInputOptionHeight == "cm" &&
            <div className="DivInputChangeOption">
                <input
                className="border-2 rounded-sm w-15"
          type="number"
          value={heightInCm}
          onChange={(e) => setHeightInCm(Number(e.target.value) || 0)}
          placeholder="cm"
        />
            {/* <p className="font-bold">cm</p> */}
          
            </div>  
          }
          
          
            {showOptionHeight &&
            <button type="button" className="btnFromInput" onClick={()=>{HandleClickchangeInputHeight("feet"); setShowOptionHeight(false)}}>
            <img src="./img/replaceIcon.svg" alt="" className="h-6 " />

            </button>
            }
            {!showOptionHeight &&
          <button type="button" className="btnFromInput " onClick={()=>{HandleClickchangeInputHeight("cm"); setShowOptionHeight(true)}} >
            <img src="./img/replaceIcon.svg" alt="" className="h-6 " />
          </button> 
            }
          
          </div>
      </label>

      <label className="labelFromInput">
        <span>Age: </span>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(Number(e.target.value) || 0)}
          placeholder="Age"
        />
      </label>

      <label className="labelFromInput">
        <span>Gender: </span>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value) }
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </label>

      <label className="labelFromInput">
        <span>Activity: </span>
        <select
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        >
          <option value="sedentary">Sedentary</option>
          <option value="light">Light</option>
          <option value="moderate">Moderate</option>
          <option value="intense">Intense</option>
          <option value="veryIntense">Very Intense</option>
        </select>
      </label>

    
      <div className='selectorGoalContainer' style={{ marginTop: 10 }}>
       <h2 className="text-lg"> <strong>  Choose your goal:</strong></h2>
      

       <p   onClick={()=> {handleGoals('maintenance')}}> <strong>Maintenance:</strong> {results.toMaintenance} kcal</p>
      
      <p onClick={()=> handleGoals('gain')} > <strong>Gain weight (+15%):</strong> {results.toGain} kcal</p>
       <p onClick={()=> handleGoals('loss')}> <strong>Loss weight (-20%):</strong> {results.toLoss} kcal</p>
      </div>
     
    </div>
    </div>
  );
};

export default Form;