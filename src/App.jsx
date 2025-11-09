import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

/**
 * Dynamically updates the form data state with the current value of the
 * form field that triggered the event.
 *
 * @param {Event} e - The event triggered by the form field change.
 */
  const handleChange = (e) => {
    const { name, value } = e.target; //dynamic field update
    setFormData({ ...formData, [name]: value}); // [name]: value syntax is used to careat a new property in the formData object with the `name` as the property key and the `value` as the property value (updates the form data dynamically) - If we had put name: value syntax, this would not update dynamically and only upated the first occurence of the name-> value of formData, in this case, name input.
  }

/**
 * Handles form submission by sending a POST request to the server and
 * displaying the response message in an alert box.
 *
 * @param {Event} e - The event triggered by the form submission.
 */
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevents page reload
    
    const response = await fetch("http://localhost:5000/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body:  JSON.stringify(formData)
    });

    const result = await response.json();
    alert(result.message);
  };

  return (
    <div className="form-container">
      <h2>Signup Form</h2>
      <form onSubmit={handleSubmit}>
        <label>
          <p>Name:</p>
          <input name="name" value={formData.name} onChange={handleChange} />
        </label>
        <label>
          <p>Email:</p>
          <input name="email" type="email" value={formData.email} onChange={handleChange} />
        </label>
        <label>
          <p>Password:</p>
          <input name="password" type="password" value={formData.password} onChange={handleChange} />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;

/**
 * Explanation:
 * We store all the inputs in a single object formData.
 * The handleChange function dynamically updated whichever field is being types in using [name]: value
 * This is efficient and scalable for large forms
 * 
 * The formData is updated as the user enters values into the input field, and not when the form is submitted.
 */
