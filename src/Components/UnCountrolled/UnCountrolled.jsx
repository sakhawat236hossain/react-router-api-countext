import React, { useRef } from 'react';

const UnCountrolled = () => {
    const emailRef = useRef("");          
    const passwordRef= useRef("");          

    const handelSubmit=(e)=>{
               e.preventDefault();
               console.log(emailRef.current.value);
               const email = emailRef.current.value
               const password = emailRef.current.value
               console.log(email,password);
    }
    return (
        <div>
                <form onSubmit={handelSubmit}>
                    <input ref={emailRef} type="email" name=""  />
                    <br />
                    <input ref={passwordRef} type="password" name=""  />
                    <br />
                    <input type="submit" value="submit" />
                </form>
        </div>
    );
};

export default UnCountrolled;