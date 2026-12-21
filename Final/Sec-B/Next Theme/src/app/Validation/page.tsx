"use client";
import { useState } from "react";
// this is for the error
type Errors = {
  name?: string;
  email?: string;
  password?: string;
  confirm?: string;
};
// this is for the form data
export default function ValidationPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
    // Massage flag
    const [errors, setErrors] = useState<Errors>({}); // start empty= no errors
    const [success, setSuccess] = useState(false); // start empty= no success massage
  // validation function
  function validate(): Errors {

    const e: Errors = {}; // empty object
    if (name.trim() === "") {
      e.name = "Name is required";
    } else if (name.trim().length < 5) {
      e.name = "Name must be at least 5 characters long";
    }
    if (email.trim() === "") {
      e.email = "Email is required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email)) {
      e.email = "Email is invalid";
    }
    if (password.trim() === "") {
      e.password = "Password is required";
    } else if (password.trim().length < 8) {
      e.password = "Password must be at least 8 characters long";
    }
    if (confirm.trim() === "") {
      e.confirm = "Confirm password is required";
    } else if (confirm !== password) {
      e.confirm = "Passwords do not match";
    }
    return e;
  }

  function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault(); // prevent page reload
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setSuccess(false); // hide the success message
      return; // add return here to prevent further execution
    }
    setSuccess(true); // only reached when there are no errors
    console.log("Valid Data", { name, email, password, confirm });

  }

  return (
  <main>
    <h1>Validation Page</h1>
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(ev) => setName(ev.target.value)}
        />
        {errors.name && <span className="error" style={{ color: "red" }}>{errors.name}</span>}
      </div>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(ev) => setEmail(ev.target.value)}
        />
        {errors.email && <span className="error" style={{ color: "red" }}>{errors.email}</span>}
      </div>
      <div>
        <label htmlFor="password">Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(ev) => setPassword(ev.target.value)}
        />
        {errors.password && <span className="error" style={{ color: "red" }}>{errors.password}</span>}
      </div>
      <div>
        <label htmlFor="confirm">Confirm Password:</label>
        <input
          type="password"
          id="confirm"
          value={confirm}
          onChange={(ev) => setConfirm(ev.target.value)}
        />
        {errors.confirm && <span className="error" style={{ color: "red" }}>{errors.confirm}</span>}
      </div>
      {success && (
        <div className="success">
          Form submitted successfully!
        </div>
      )}
      <button type="submit">Submit</button>
    </form>
    {success && <p style={{ color: "green" }}>Form submitted successfully!</p>}
  </main>


  )
}
