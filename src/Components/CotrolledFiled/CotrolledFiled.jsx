import React, { useState } from "react";

const ControlledField = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
const [email,setEmail]=useState('')
const [name,setName]=useState("")
  const handelSubmit = (e) => {
    e.preventDefault();
    console.log(email,name, password);
  };

  const handelPasswordonChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (value.length < 6) {
      setError("Password must be 6 characters or longer.");
    } else {
      setError("");
    }
  };

  const emailHandelarChange =(e)=>{
       setEmail(e.target.value)
  }
  const emailNameChange =(e)=>{
       setName(e.target.value)
  }

  return (
    <div>
      <form onSubmit={handelSubmit}>
        <input onChange={emailNameChange} type="text" defaultValue={name} placeholder="name"/>
        <br />
        <input onChange={ emailHandelarChange} defaultValue={email} type="email" name="email"  required />
        <br />
        <input
          type="password"
          onChange={handelPasswordonChange}
          name="password"
          value={password}
         
          required
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
      {error && (
        <p style={{ color: "red" }}>
          <small>{error}</small>
        </p>
      )}
    </div>
  );
};

export default ControlledField;
