"use client"; // CONCEPT: Client Component → runs in the browser, so useState and form events work

import { useState, type FormEvent } from "react"; // CONCEPT: Import → useState hook + FormEvent type

// CONCEPT: TypeScript type → describes the shape of the errors object
type Errors = {
  name?: string;     // "?" = optional → only exists when there is an error
  email?: string;
  password?: string;
  confirm?: string;
};

// CONCEPT: Page component → "export default" tells Next.js this is the page
export default function ValidationPage() {
  // CONCEPT: State (controlled inputs) → each input's text is stored here
  const [name, setName] = useState("");         // name = value, setName = function to change it
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // CONCEPT: State for UI → error messages and success flag
  const [errors, setErrors] = useState<Errors>({}); // starts empty = no errors
  const [success, setSuccess] = useState(false);    // starts false = no success message

  // CONCEPT: Validation function → checks inputs and returns the errors it finds
  function validate(): Errors {
    const e: Errors = {}; // empty object; errors are added to it below

    // CONCEPT: Required check → .trim() removes spaces, so "   " counts as empty
    if (name.trim() === "") {
      e.name = "Name is required";
    } else if (name.trim().length < 3) {
      // CONCEPT: Length check → at least 3 characters
      e.name = "Name must be at least 3 characters";
    }

    // CONCEPT: Required + format check → regex tests the email pattern
    if (email.trim() === "") {
      e.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      // .test() returns true if the pattern matches; "!" makes it "if NOT valid"
      e.email = "Enter a valid email, e.g. rahim@aiub.edu";
    }

    // CONCEPT: Length check → password must be 6+ characters
    if (password.length < 6) {
      e.password = "Password must be at least 6 characters";
    }

    // CONCEPT: Match check → confirm must be exactly the same as password
    if (confirm !== password) {
      e.confirm = "Passwords do not match";
    }

    return e; // send the collected errors back to whoever called validate()
  }

  // CONCEPT: Event handler → runs when the form is submitted
  function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault(); // CONCEPT: preventDefault → stops the browser reloading the page

    const found = validate(); // run all checks, get the errors object
    setErrors(found);         // CONCEPT: setState → React re-renders and shows the errors

    // CONCEPT: Object.keys → list of fields that have errors; length > 0 means "something is wrong"
    if (Object.keys(found).length > 0) {
      setSuccess(false); // hide any old success message
      return;            // CONCEPT: early return → stop here, do NOT send the data
    }

    // No errors → this is where you would send data to the backend (fetch to NestJS)
    setSuccess(true); // show the success message
    console.log("Valid data:", { name, email, password }); // CONCEPT: debugging → see the data in F12 console
  }

  // CONCEPT: JSX → what is shown on the screen
  return (
    <main>
      <h1>Student Registration</h1>

      {/* CONCEPT: Form + onSubmit → calls handleSubmit when Register is clicked
          noValidate → turns off the browser's own popups, so only our messages show */}
      <form onSubmit={handleSubmit} noValidate>

        {/* NAME */}
        <div>
          <label>Name</label>
          <br />
          {/* CONCEPT: Controlled input → value comes from state; onChange updates state on every key */}
          <input value={name} onChange={(e) => setName(e.target.value)} />
          {/* CONCEPT: Conditional rendering (&&) → show the error only if it exists */}
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        {/* EMAIL */}
        <div>
          <label>Email</label>
          <br />
          <input value={email} onChange={(e) => setEmail(e.target.value)} /> {/* e.target.value = typed text */}
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        {/* PASSWORD */}
        <div>
          <label>Password</label>
          <br />
          <input
            type="password" // hides the characters as dots
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label>Confirm Password</label>
          <br />
          <input
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
          {errors.confirm && <p style={{ color: "red" }}>{errors.confirm}</p>}
        </div>

        <br />
        {/* CONCEPT: Submit button → type="submit" triggers the form's onSubmit */}
        <button type="submit">Register</button>
      </form>

      {/* CONCEPT: Conditional rendering → green message only when success is true */}
      {success && <p style={{ color: "green" }}>Registered successfully, {name}!</p>}
    </main>
  );
}