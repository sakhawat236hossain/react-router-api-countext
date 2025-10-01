import React from "react";
import UseInputField from "../../Hooks/UseInputField";

const HookForms = () => {
  const [name, nameOnChang] = UseInputField("");
  const [email, emailOnChang] = UseInputField("");

  const handelSubmit = (e) => {
    e.preventDefault();
    console.log("submit", name,email);
  };

  return (
    <div>
      <form onSubmit={handelSubmit}>
        <input value={name} type="text" onChange={nameOnChang} />
        <br />
        <input type="email" name="" id="" onChange={emailOnChang} />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default HookForms;
