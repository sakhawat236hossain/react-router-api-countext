import React from 'react';
import Cousin from './Cousin';

const Uncle = () => {
    return (
        <div>
            <h3>Uncle</h3>
            <section className='flex'>
                
                <Cousin name='mominul'></Cousin>
                <Cousin name='rasel'></Cousin>
                <Cousin name='Rafsa'></Cousin>
            </section>
        </div>
    );
};

export default Uncle;