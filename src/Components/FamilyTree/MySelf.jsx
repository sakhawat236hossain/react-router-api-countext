import React from 'react';
import Special from './Special';

const MySelf = ({asset}) => {
    return (
        <div>
            <h3>my self</h3>
            <Special asset={asset}></Special>
        </div>
    );
};

export default MySelf;