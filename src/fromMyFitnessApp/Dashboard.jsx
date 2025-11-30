import { useRef, useState } from "react";
import { useCalculate } from "../hooks/useCalculate";

import { SearchMacros, useSearchMacros } from "./SeachMacros";
import { Calender } from "./calender";
import { Form } from "./Form";
// import { useCaloriesStore } from '../hooks/useCaloriesStore';
import { useView } from "../hooks/useView";
import { useInput } from "../hooks/useInputProvider";
import { useMacroCalc } from "../hooks/useMacrosCalc";
import { createElement } from "react";
// import {useShow} from '../hooks/useShow'

const Dashboard = () => {
  const { view, handleView } = useView();
  const { calories, carbohydrate, protein, fat,hydrate,removeHydration,
    addHydration, ledger, selectedDate, setSelectedDate,} = useSearchMacros();
  const [showMenu, setShowMenu] = useState(false);
  //    const {results,maintenance,tmb} = useCalculate()

  const { patchMacros, macros } = useMacroCalc();
  
  
    //hydrate actions 
    const handleremoveWaterbottle = () => removeHydration(500);
      const handleAddWaterbottle = () => addHydration(500);
      const bottlesCount = Math.floor((hydrate || 0) / 500);


  // DayPicker necesita un Date; del contexto recibimos un string YYYY-MM-DD
  const selected = selectedDate
    ? new Date(`${selectedDate}T00:00:00`)
    : undefined;

  // Entrada del día (totales + items). Si no existe, usa ceros y lista vacía.
  const day = ledger[selectedDate] || {
    totals: { calories: 0, protein: 0, carbohydrate: 0, fat: 0, hydrate: 0 },
    items: [],
  };

  return (
    <div className="sliderStepStyle">
      <div className=" pl-8 pr-8 pt-5 w-full flex justify-between">
        <h1 className="font-bold text-2xl pr-2 text-white">MyfitnessApp v0.5</h1>
        <img
          src="./img/menuWhite.svg"
          className="h-10"
          alt=""
          onClick={() => setShowMenu(!showMenu)}
        />
      </div>
      {view === "form" && <Form />}
      {view === "search" && <SearchMacros />}
      {view === "calender" && <Calender />}

   

    
      {showMenu && (
        <div className="menu">
          <button type="button" onClick={() => {handleView("form"); setShowMenu(false)}} id="btn">
          <img src="../img/menu/recalculate.svg" alt="" /> 
          Recalculate
          </button>

          <button
            type="button"
            onClick={() => {
              handleView("dash");
              setShowMenu(false);
            }}
            className={view === "dash flex flex-row" ? view : ""}
            id="btn"
          >
            <img src="../img/menu/dashboard.svg" alt="" />
            Dash
          </button>
          <button
            type="button"
            onClick={() => {
              handleView("search");
              setShowMenu(false);
            }}
            className={view === "search" ? view : ""}
            id="btn"
          >
            <img src="../img/menu/search.svg" alt="" />
            Search
          </button>
          <button
            type="button"
            onClick={() => {
              handleView("calender");
              setShowMenu(false);
            }}
            className={view === "calender" ? view : ""}
            id="btn"
          >
            <img src="../img/menu/calender.svg" alt="" />
            Calender
          </button>
        </div>
      )}
      <div className="content ">
        {view === "dash" && (
          <div className=" flex flex-col w-full gap-5  h-150  overflow-y-scroll mb-2">
            <div
              className=" w-full h-60 flex flex-col gap-1.5
                     rounded-xl p-3 text-white bg-gray-800
                     shadow-xl/30 shadow-gray-900"
            >
              {/* w-full h-48 border-4 rounded-4xl place-items-stretch
flex flex-row justify-items-center  justify-center text-center */}

              {/* calories */}

              <div className="macroDetauls">
                <div className="nameMacro">
                  <p className="">Calories</p>
                  <img src="../img/goal.svg" alt="" className="" />
                </div>
                <div className="bg-gray-900 progressBar">
                
               
                 
                 <div className="progressBarDinamic bg-blue-500"
                 style={{width: `${(calories/macros.calories) * 100}%`}}>
                 <p className="detaulsProgress">
                    {calories}/ {macros.calories} Kcal
                 </p>
                 </div>
                 
                
                </div>
               
              </div>

              {/* calories end */}

              {/* protein  */}
              <div className=" macroDetauls ">
                <div className="nameMacro">
                  <p>Protein</p>
                  <img src="../img/meat.svg" alt="" />
                </div>
               <div className="bg-gray-900 progressBar ">
               
               <div className="  progressBarDinamic bg-red-500 "
               style={{width: `${(protein/macros.protein) * 100}%`}}
               >
                 <p className="detaulsProgress">
                    {protein}/{macros.protein}g
                  </p>
                </div>
               </div>
              </div>

              {/* protein end */}

              {/* carbohydrate */}
              <div className="macroDetauls ">
                <div className=" nameMacro">
                  <p>Carbohydrates</p>
                  <img src="../img/bread.svg" alt="" />
                </div>
                    <div className=" progressBar ">
                   
                    <div className=" progressBarDinamic 
                    bg-amber-500 "
                    style={{width: `${(carbohydrate/macros.carbohydrate) * 100 || 0}%`}}>
                  
                </div>
                <p className="detaulsProgress">
                    {carbohydrate}/{macros.carbohydrate}g
                  </p>
                    </div>
               
              </div>
              {/* carbohydrate end */}

              {/* fat */}
              <div className=" macroDetauls">
                <div className="nameMacro">
                  <p>Fats</p>
                  <img src="../img/oil.svg" alt="" />
                </div>

                <div className=" progressBar">
                <div className="   progressBarDinamic bg-green-500"
                style={{width: `${(fat/macros.fat) * 100}%`}}>
                  <p className="detaulsProgress">
                    {fat}/{macros.fat}g
                  </p>
                </div>
                </div>
                
              </div>
              {/* fat end */}

              {/* content */}
            </div>


            <div className="contentHydrationSection ">
  <div className="flex justify-between">
    <p className="font-bold">Hydration</p>
    <div className="flex">
      <p>
        {hydrate}/{macros.hydrate}ml
      </p>
      <div className="flex gap-2">
      <img src="../img/water-bottle.svg" alt="" className="h-6" />
      <button onClick={handleremoveWaterbottle}>
        <img src="../img/trashcan.svg" alt="" className="h-6  transition-transform duration-200 ease-in-out active:scale-[0.8]" />
      </button>
      </div>
      
    </div>
  </div>

  <div className="flex flex-wrap max-h-30  overflow-y-scroll">
    <div className="contentWaterBottle">
      {Array.from({ length: bottlesCount }).map((_, i) => (
        <img
          key={i}
          src="./img/hydrationSetion/2w.svg"
          className="imgWaterbottle"   // misma clase que ya usabas
          alt=""
        />
      ))}
    </div>
    <button onClick={handleAddWaterbottle}>
      <img
        src="./img/hydrationSetion/5w.svg"
        className="h-14 btnAddbottleWater"
        alt=""
      />
    </button>
  </div>
</div>



           

            <div className="contentHydrationSection">
              <h4 className="font-semibold mb-2">Meals of the day</h4>
              {day.items.length === 0 ? (
                <p className="opacity-70">No entries for this day.</p>
              ) : (
                <ul className="space-y-1 text-sm max-h-30 overflow-y-scroll p-2">
                  {day.items.map((it, i) => (
                    <li key={i} className="flex justify-between gap-2">
                      <span className=" font-bold">{it.name}</span>
                      <span className="text-wrap">
                        {it.calories} Kcal · P {it.protein} g · C{" "}
                        {it.carbohydrate} g · F {it.fat} g · {it.hydrate} ml
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      
      </div>
    </div>
  );
};

export default Dashboard;
