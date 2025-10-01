import React, { use } from 'react';
import Cousin from './Cousin';
import { MoneyContext } from './FamilyTree';

const Aunt = ({asset}) => {
    const [money,setMoney]= use(MoneyContext)
    const handeAddMoney =()=>{
        setMoney(money+5000)
    }
    return (
        <div>
            <h3>Aunt</h3>
        
         <section className='flex'>
           <Cousin name='sakhawat'></Cousin>
           <Cousin asset={asset} name='Tom Tom'></Cousin>
          <button onClick={handeAddMoney}>add 5000tk</button>
         </section>

        </div>
    );
};

export default Aunt;