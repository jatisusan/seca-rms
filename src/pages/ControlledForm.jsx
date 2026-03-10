import { useState } from "react";

const ControlledForm = () => {
  const [fullName, setFullName] = useState("");
  return (
    <div>
      <h2>Controlled Form</h2>

      <input
        type="text"
        placeholder="Enter full name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <p>Full Name: {fullName}</p>
    </div>
  );
};

export default ControlledForm;
