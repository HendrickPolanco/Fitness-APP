

import React, {
  useState,
  useCallback,
  createContext,
  useContext,
  useEffect,
  useRef,
} from "react";
import { useLocalStorageState, todayISO } from "@/hooks/useLocalStorageState";
import { useScannerBarcodeNutritionProduction } from "./scannerBarcodeNutritionsProduct";

const SearchMacrosCtx = createContext(null);

// ===== Provider =====
export default function SeachMacrosProvider({ children }) {


  // API/search state
  const [query, setQuery] = useState("");
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");
    //scanner

  // Manual entry fields
  const [caloriosFromInsertManually, setCaloriosFromInsertManually] =
    useState("");
  const [carbohydrateFromInsertManually, setCarbohydrateFromInsertManually] =
    useState("");
  const [proteinFromInsertManually, setProteinFromInsertManually] = useState("");
  const [fatFromInsertManually, setFatFromInsertManually] = useState("");
  const [mealName,setMealName] = useState("");
  // Calendar / ledger state
  // ledger: { "YYYY-MM-DD": { totals:{calories,protein,carbohydrate,fat}, items:[...] } }
  const [selectedDate, setSelectedDate] = useLocalStorageState(
    "selectedDate",
    todayISO()
  );
  const [ledger, setLedger] = useLocalStorageState("macrosLedger", {});
  const [lastDate, setLastDate] = useLocalStorageState("lastDate", todayISO());

  // Auto-switch to "today" when the day changes (does NOT erase history)
  useEffect(() => {
    const tick = () => {
      const t = todayISO();
      if (t !== lastDate) {
        setLastDate(t);
        setSelectedDate(t);
      }
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [lastDate, setLastDate, setSelectedDate]);

  // Search
  const search = async () => {
    setErr("");
    try {
      const res = await fetch(
        "https://api.calorieninjas.com/v1/nutrition?query=" +
          encodeURIComponent(query),
        {
          method: "GET",
          headers: { "X-Api-Key": import.meta.env.VITE_CALORIE_NINJAS_API_KEY },
        }
      );
      if (!res.ok) {
        const t = await res.text();
        throw new Error(`HTTP ${res.status} ${t.slice(0, 120)}`);
      }
      const json = await res.json();
      setData(json);
    } catch (e) {
      setErr(e.message || "Error");
    }
  };

  
   


  // Current item (preview) from API or manual
  const nameData = data?.items?.[0]?.name ||
  mealName ||
  "";
  const caloriesData =
    Number(data?.items?.[0]?.calories) ||
    Number(caloriosFromInsertManually) ||
   
    0;
  const proteinData =
    Number(data?.items?.[0]?.protein_g) ||
    Number(proteinFromInsertManually) ||
    0;
  const carbohydrateData =
    Number(data?.items?.[0]?.carbohydrates_total_g) ||
    Number(carbohydrateFromInsertManually) ||
    0;
  const fatData =
    Number(data?.items?.[0]?.fat_total_g) || Number(fatFromInsertManually) || 0;

  // Selected day totals (derived from ledger)
  const dayEntry =
    ledger[selectedDate] || {
      totals: { calories: 0, protein: 0, carbohydrate: 0, fat: 0 ,hydrate: 0},
      items: [],
    };
  const { calories, protein, carbohydrate, fat, hydrate} = dayEntry.totals;

  // Add current preview values to the selected day in the ledger
  const addMacros = useCallback(() => {
    setLedger((prev) => {
      const current =
        prev[selectedDate] || {
          totals: { calories: 0, protein: 0, carbohydrate: 0, fat: 0,hydrate:0 },
          items: [],
        };

      const newTotals = {
        calories: Math.round(current.totals.calories + (caloriesData || 0)),
        protein: Math.round(current.totals.protein + (proteinData || 0)),
        carbohydrate: +(
          current.totals.carbohydrate + (carbohydrateData || 0)
        ).toFixed(1),
        fat: +(current.totals.fat + (fatData || 0)).toFixed(1),
      };

      const newItems = [
        ...current.items,
        {
          name: nameData || query || "custom",
          calories: caloriesData || 0,
          protein: proteinData || 0,
          carbohydrate: carbohydrateData || 0,
          fat: fatData || 0,
          addedAt: new Date().toISOString(),
        },
      ];

      return { ...prev, [selectedDate]: { totals: newTotals, items: newItems } };
    });
  }, [
    setLedger,
    selectedDate,
    nameData,
    query,
    caloriesData,
    proteinData,
    carbohydrateData,
    fatData,
  ]);

  // === Hydration actions ===
const addHydration = useCallback((amount = 500) => {
  setLedger((prev) => {
    const current = prev[selectedDate] || {
      totals: { calories: 0, protein: 0, carbohydrate: 0, fat: 0, hydrate: 0 },
      items: [],
    };
    const newTotals = {
      ...current.totals,
      hydrate: (current.totals.hydrate || 0) + amount,
    };

    const waterItem = {
      name: "Water",
      calories: 0,
      protein: 0,
      carbohydrate: 0,
      fat: 0,
      hydrate: amount,              // <- clave para que aparezca en la lista
      addedAt: new Date().toISOString(),
    };

    return { ...prev, [selectedDate]: {
       ...current, totals: newTotals ,
      items:[...current.items, waterItem]} };
  });
}, [setLedger, selectedDate]);

const removeHydration = useCallback((amount = 500) => {
  setLedger((prev) => {
    const current = prev[selectedDate] || {
      totals: { calories: 0, protein: 0, carbohydrate: 0, fat: 0, hydrate: 0 },
      items: [],
    };
    const newTotals = {
      ...current.totals,
      hydrate: Math.max(0, (current.totals.hydrate || 0) - amount),
    };
    return { ...prev, [selectedDate]: { ...current, totals: newTotals } };
  });
}, [setLedger, selectedDate]);

  // Optional: reset only the selected day
  const resetSelectedDay = useCallback(() => {
    setLedger((prev) => ({
      ...prev,
      [selectedDate]: {
        totals: { calories: 0, protein: 0, carbohydrate: 0, fat: 0 ,hydrate:0},
        items: [],
      },
    }));
  }, [selectedDate, setLedger]);




  return (
    <SearchMacrosCtx.Provider
      value={{
        //
        // API / UI
        err,
        query,
        setQuery,
        search,
      

        // current preview values
        nameData,
        caloriesData,
        proteinData,
        carbohydrateData,
        fatData,

        // manual inputs
        mealName,
        setMealName,
        caloriosFromInsertManually,
        setCaloriosFromInsertManually,
        carbohydrateFromInsertManually,
        setCarbohydrateFromInsertManually,
        proteinFromInsertManually,
        setProteinFromInsertManually,
        fatFromInsertManually,
        setFatFromInsertManually,

        // calendar
        ledger,
        selectedDate,
        setSelectedDate,

        // selected day totals
        calories,
        protein,
        carbohydrate,
        fat,
        hydrate,

        //hydration actions
        removeHydration,
        addHydration,

        // actions
        addMacros,
        resetSelectedDay,
      }}
    >
      {children}
      
    </SearchMacrosCtx.Provider>
  );
}

// ===== Hook to consume the context =====
export function useSearchMacros() {
  const ctx = useContext(SearchMacrosCtx);
  if (!ctx) throw new Error("provider have to be inside");
  return ctx;
}

// ===== Panel component (local panel state to avoid page unmount) =====
export function SearchMacros() {
  const {

    

    err,
    query,
    setQuery,
    search,

    // preview values
    nameData,
    caloriesData,
    proteinData,
    carbohydrateData,
    fatData,

    // manual fields
    mealName,
    setMealName,
    caloriosFromInsertManually,
    setCaloriosFromInsertManually,
    carbohydrateFromInsertManually,
    setCarbohydrateFromInsertManually,
    proteinFromInsertManually,
    setProteinFromInsertManually,
    fatFromInsertManually,
    setFatFromInsertManually,

    // actions
    addMacros,

    // selected day totals
    calories,
    protein,
    carbohydrate,
    fat,

  } = useSearchMacros();

  const {videoRef,getProduct,barcode,setBarcode,startScanner,stopScanning,propsOfProduct} = useScannerBarcodeNutritionProduction();

  // Local panel: 'preview' | 'manual' | null
  const [panel, setPanel] = useState(null);
  const [switchButton, setSwitchButton]=  useState(true)

  const handleSearchClick = async () => {
    setPanel("preview"); // show preview immediately
    await search();      // fetch; preview updates when data arrives
  };

  const handleManualClick = () => {
    setPanel("manual");
  };
  const handleClickScaner = () => {
    setPanel("scaner");
  };

 
  

  return (
    <div className="w-full justify-center items-center flex flex-col">
      {/* Controls */}
      <div className="flex flex-col gap-2 w-full items-center">

        <div className="flex flex-row gap-5  ">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="pizza"
          className="border-gray-800 border-b-2 w-full mr-1.3"
        />
        <button onClick={handleSearchClick} className="font-bold cursor-pointer
         transition-transform duration-200 ease-in-out 
        active:scale-[0.8]">
          Search
        </button>
        </div>
        
        <div className="flex flex-row gap-2.5 mb-10">
        <button
          type="button"
          className="bg-gray-800 shadow-gray-900 shadow-xl text-white rounded-sm p-2"
          onClick={handleManualClick}
        >
          Insert manually
        </button>

        <button
          type="button"
          className="bg-gray-800 shadow-gray-900 shadow-xl text-white rounded-sm p-2"
          onClick={handleClickScaner}
        >
          Scanner
        </button>
        </div>
       

      </div>

      {err && <p style={{ color: "red" }}>{err}</p>}

      {/* Show ONLY ONE panel at a time */}
      {panel === "manual" && (
        <div className="bg-gray-800 shadow-gray-900 shadow-xl
         
          rounded-xl w-5/6  flex flex-col gap-5 text-2xl pt-3 pb-3 pl-3">

<label>
            <span>Meal name: </span>
            <input
              className="border-b-2 border-gray-900 w-3xs"
              type="text"
              placeholder="name"
              value={mealName}
              onChange={(e) =>
                setMealName((e.target.value) || "")
              }
            />
          </label>

          <label>
            <span>Calories: </span>
            <input
              className="border-b-2  border-gray-900 w-3xs"
              type="number"
              placeholder="Calories"
              value={caloriosFromInsertManually}
              onChange={(e) =>
                setCaloriosFromInsertManually(Number(e.target.value) || "")
              }
            />
          </label>

          <label>
            <span>Protein: </span>
            <input
              className="border-b-2  border-gray-900 w-3xs"
              type="number"
              placeholder="Protein"
              value={proteinFromInsertManually}
              onChange={(e) =>
                setProteinFromInsertManually(Number(e.target.value) || "")
              }
            />
          </label>

          <label>
            <span>Carbohydrate: </span>
            <input
              className="border-b-2  border-gray-900 w-3xs"
              type="number"
              placeholder="Carbohydrate"
              value={carbohydrateFromInsertManually}
              onChange={(e) =>
                setCarbohydrateFromInsertManually(Number(e.target.value) || "")
              }
            />
          </label>

          <label>
            <span>Fat: </span>
            <input
              className="border-b-2  border-gray-900 w-3xs"
              type="number"
              placeholder="fat"
              value={fatFromInsertManually}
              onChange={(e) =>
                setFatFromInsertManually(Number(e.target.value) || "")
              }
            />
          </label>
                <center>
                <button type="button" onClick={()=>{addMacros(); setPanel(null)}} className="btnfromScanner text-xl">
            Add
          </button>
                </center>
         
        </div>
      )}

      {panel === "preview" && (
        <div className="bg-gray-800 shadow-gray-900 shadow-xl
         rounded-xl w-5/6 mt-6 flex flex-col gap-5 text-2xl pt-3 pb-3 pl-3">
          <ul>
            <h2>{nameData}</h2>
            <li>
              <strong>Calories: </strong>
              {caloriesData} Kcal
            </li>
            <li>
              <strong>Protein: </strong>
              {proteinData} g
            </li>
            <li>
              <strong>Carbohydrate: </strong>
              {carbohydrateData} g
            </li>
            <li>
              <strong>Total fat: </strong>
              {fatData} g
            </li>
           
          </ul>

          <center>
            <button type="button" onClick={()=>{addMacros();  setPanel(null)}} className="btn text-xl">
              Add
            </button>
          </center>
        </div>
      )}

      {panel === "scaner" && (

        <div className='bg-gray-800 shadow-gray-900 shadow-xl rounded-xl p-5 
        flex flex-col items-center
        '>
        
          <div className="w-full flex flex-col items-center ">
            <p>Scanner </p>
          <video ref={videoRef}
         autoPlay muted playsInline />
          <p className="font-bold"> {barcode}
            
          </p>
          
          </div>
        
         <div>

          <div className="flex flex-row gap-4 mt-5  " >
          
         {switchButton && (
          <button type="button" onClick={()=> {startScanner() ; setSwitchButton(false)}}
          className="btnfromScanner"
          
          >Start Camera</button>) }

          {!switchButton && ( 
            

              <button type="button" onClick={()=> {stopScanning() ; setSwitchButton(true)}}
            className="btnfromScanner"
            
            >Stop</button>
          )}
          

          

          <button type="button" onClick={()=> { getProduct() ; setPanel("manual")}}
          className="btnfromScanner "
          >search product</button>
        
          
          </div>
         

         </div>
        </div>
      )}
    </div>
  );
}
