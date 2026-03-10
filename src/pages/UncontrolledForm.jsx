import { useRef } from "react";

const UncontrolledForm = () => {
  const emailRef = useRef();

  const handleClick = () => {
    alert(`Your email is: ${emailRef.current.value}`);
  };
  return (
    <div>
      <h2>Uncontrolled Form</h2>
      <input type="email" placeholder="Enter email" ref={emailRef} />
      {/* <p>Email: {emailRef.current && emailRef.current.value}</p> */}
      <button onClick={handleClick}>Show Email</button>
    </div>
  );
};

export default UncontrolledForm;
