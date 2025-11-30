

import React, { useState } from 'react'
import { useLocalStorageState } from './useLocalStorageState';

export const useView = () => {

    const [view,setView] = useState("dash");
    
    const handleView = (changeView) =>{
        setView(changeView)
    }

  return {view,setView, handleView}
}

