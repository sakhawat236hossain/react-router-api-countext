import React, { createContext, useState } from 'react';


import Grandpa from './Grandpa';
import'./family-tree.css'
 export const AssetContext = createContext("")
 export const MoneyContext = createContext(0)
const FamilyTree = () => {
    const [money,setMoney ]=useState(0);
    const asset ='diamond'
    const newAsset = 'gold'
    return (
        <div className='family-tree'>
            <h2>Family tree</h2>
            <h2>Totle family money {money}</h2>
         <MoneyContext value={[money,setMoney]}>
            <AssetContext.Provider value={newAsset}>
               <Grandpa asset={asset}></Grandpa>
         </AssetContext.Provider>
         </MoneyContext>
        </div>
    );
};

export default FamilyTree;


/**
 * 1. create a countext using createcontrxt with a deafult value 
 * 2 . make sure you exporat the contrext to be used in other files 
 * 
 */ 