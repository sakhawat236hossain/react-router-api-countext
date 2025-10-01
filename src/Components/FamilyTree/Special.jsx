import React, { useContext } from 'react';
import { AssetContext } from './FamilyTree';

const Special = ({name,asset}) => {
    const newAsset = useContext(AssetContext);
    console.log(newAsset);
    return (
        <div>
            <h3>special {name}</h3>
            <p>asset {asset}</p>
            <p>New Asset : {newAsset}</p>
        </div>
    );
};

export default Special;