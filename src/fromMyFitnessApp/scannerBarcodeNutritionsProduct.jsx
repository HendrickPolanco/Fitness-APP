

// 20735161685
import { useContext, useMemo, useRef, useState } from "react";
import {BrowserMultiFormatReader} from "https://cdn.jsdelivr.net/npm/@zxing/browser@latest/+esm";
import { createContext } from "react";
import { useSearchMacros } from "./SeachMacros";

const propsOfProductScannedCtx = createContext(null)

export const ScannerBarcodeNutritionProductionProvider = ({children}) => {
    
    const {
        setMealName,
        caloriosFromInsertManually,
        setCaloriosFromInsertManually,
        carbohydrateFromInsertManually,
        setCarbohydrateFromInsertManually,
        proteinFromInsertManually,
        setProteinFromInsertManually,
        fatFromInsertManually,
        setFatFromInsertManually,
    }= useSearchMacros()
    // 020735161685
const videoRef  = useRef(null);
const controlsRef = useRef(null);
const readerRef = useRef(null);
const [barcode,setBarcode] = useState("");
const [propsOfProduct,setPropsOfProduct] = useState({
    name:null, calories: null, protein: null, fat: null, carbohydrate:null,
});

const startScanner = async() => {

        if(!readerRef.current) readerRef.current = new BrowserMultiFormatReader();
        controlsRef.current = await readerRef.current.decodeFromConstraints(
            {video: {facingMode: {ideal: "enviroment"}}, audio: false},
            videoRef.current,
            (res) => {if (res) setBarcode(res.text);}
        );
        
       
   
}


const stopScanning = () =>{
    try { controlsRef.current?.stop()}catch{}
    try {readerRef.current?.reset()}catch{}
};

const getProduct = async() =>{
    // if(!barcode) return null;

    await fetch(`https://world.openfoodfacts.net/api/v2/product/${barcode}.json`, {
        method: "GET",
        headers: { Authorization: "Basic " + btoa("off:off") },
      })
        .then((response) => response.json())
        .then((json) => {
              if (json.status === 1) {
    console.log('Producto:', json.product.product_name);
    console.log('Nutrientes:', json.product.nutriments);

                    setMealName(json.product.product_name)
                    setCaloriosFromInsertManually(json.product.nutriments["energy-kcal_serving"])
                    setProteinFromInsertManually(json.product.nutriments.proteins)
                    setCarbohydrateFromInsertManually(json.product.nutriments.carbohydrates)
                    setFatFromInsertManually(json.product.nutriments.fat)
                    // setPropsOfProduct({
                    //     name:json.product.product_name,
                    //      calories: ,
                    //       protein: ,
                    //        fat: ,
                    //      carbohydrate:,
                    // })
  } else {
    console.log('Producto no encontrado');
  }

  
        })
        .catch(err => console.error(err))
       
       
}
// const name_ProductFromscanner = json.product.product_name;
//     const fat_ProductFromScanner = json.product.nutriments.fat;
//     const calories_ProductFromScanner = json.product.nutriments["energy-kcal_serving"]
//     const protein_ProductFromScanner = json.product.nutriments.proteins;
//     const carbohydrate_ProductFromScanner = json.product.nutriments.carbohydrates;

    
        // const savePropOfproductScanned = useMemo(() => ({
        //      nameProductFromscanner : name_ProductFromscanner || 0 ,
        //     caloresProductFromscanner : calories_ProductFromScanner || 0 ,
        //      fatProductFromscanner : fat_ProductFromScanner || 0 ,
        //      proteinProductFromScanner : protein_ProductFromScanner || 0 ,
        //       carbohydrateProductFromScanner : carbohydrate_ProductFromScanner || 0 ,
           
        // }), [name_ProductFromscanner, fat_ProductFromScanner,
        //     calories_ProductFromScanner,protein_ProductFromScanner,
        //     carbohydrate_ProductFromScanner]);


return (


<propsOfProductScannedCtx.Provider value={{
    videoRef,
    startScanner,stopScanning,
    barcode,setBarcode, getProduct, propsOfProduct,
}} >
    {children}
</propsOfProductScannedCtx.Provider>
)
}


export const  useScannerBarcodeNutritionProduction = () =>{

    const ctx = useContext(propsOfProductScannedCtx);
    if(!ctx )  throw new error("the provider of scanner a Product, it's not working");
        return ctx;
}