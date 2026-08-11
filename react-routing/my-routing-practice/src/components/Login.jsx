import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  
  const navigateMe = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(data);
   if (
  data.email === "harsh@gmail.com" &&
  data.password === "Pass@123"
) {
  localStorage.setItem("token", "loggedIn");
  navigateMe("/dashboard");
}

    

   
    setData({
      email: "",
      password: "",
    });
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            EMAIL:
            <input
              type="text"
              name="email"
              value={data.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <br />

        <div>
          <label>
            PASSWORD:
            <input
              type="text"
              name="password"
              value={data.password}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <br />

        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default Login;