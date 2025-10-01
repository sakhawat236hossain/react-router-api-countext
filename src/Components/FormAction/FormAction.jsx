import React from 'react';

const FormAction = () => {
    const handelFormAction=(formData)=>{
        console.log(formData.get("name"));
        console.log(formData.get("email"));
    }
    return (
        <div>
            <form action={handelFormAction}>
                <input type="text" name='name' placeholder='name' />
                <br />
                <input type="text" name='email' placeholder='email' />
                <br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default FormAction;