import React from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { useSearchMacros } from "@/fromMyFitnessApp/SeachMacros";
import { todayISO } from "@/hooks/useLocalStorageState";

// Convierte un Date a YYYY-MM-DD respetando hora local (evita desfaces por zona horaria)
function toLocalISODate(d) {
  if (!d) return null;
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

export const MyCalender = () => {
  const { ledger, selectedDate, setSelectedDate } = useSearchMacros();

  // DayPicker necesita un Date; del contexto recibimos un string YYYY-MM-DD
  const selected = selectedDate ? new Date(`${selectedDate}T00:00:00`) : undefined;

  // Entrada del día (totales + items). Si no existe, usa ceros y lista vacía.
  const day = ledger[selectedDate] || {
    totals: { calories: 0, protein: 0, carbohydrate: 0, fat: 0 },
    items: [],
  };
  const { calories, protein, carbohydrate, fat ,hydrate} = day.totals;

  return (
    <div className="  h-150 pl-5 pr-5  mt-2  flex flex-col items-center overflow-y-scroll
    ">
      <h3 className="font-bold pb-2">Calendar</h3>

      <DayPicker
      className="bg-gray-800 p-3 rounded-xl shadow-gray-900 shadow-xl"
        mode="single"
        selected={selected}
        onSelect={(d) => {
          const iso = toLocalISODate(d);
          if (iso) setSelectedDate(iso);
        }}
      />

      <div className=" mt-6  h-fit ">
        <p className="font-bold">
          {selectedDate
            ? `Date: ${new Date(`${selectedDate}T00:00:00`).toLocaleDateString()}`
            : "No date selected"}
        </p>

        {/* Totales del día seleccionado */}
        <div className="mt-3 bg-gray-800 rounded-lg p-3 
            shadow-gray-900 shadow-xl
        ">
          <h3 className="font-bold text-lg mb-2">Totals (selected day)</h3>
          <p>
            <strong>Calories: </strong>
            {calories} Kcal
          </p>
          <p>
            <strong>Protein: </strong>
            {protein} g
          </p>
          <p>
            <strong>Carbohydrate: </strong>
            {carbohydrate} g
          </p>
          <p>
            <strong>Total fat: </strong>
            {fat} g
          </p>

          <p>
            <strong>Total fat: </strong>
            {hydrate} ml
          </p>
        </div>

        {/* Items del día (cada comida añadida con "Add") */}
        <div className="mt-4  rounded-lg p-3
           bg-gray-800 
            shadow-gray-900 shadow-xl mb-5">
          <h4 className="font-semibold mb-2">Items</h4>
          {day.items.length === 0 ? (
            <p className="opacity-70">No entries for this day.</p>
          ) : (
            <ul className="space-y-1 text-sm">
              {day.items.map((it, i) => (
                <li key={i} className="flex justify-between gap-2">
                  <span className="font-medium">{it.name}</span>
                  <span className="text-wrap">
                    {it.calories} Kcal · P {it.protein} g · C {it.carbohydrate} g · F {it.fat} g · H {it.hydrate}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
