import axios from "axios";
import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const[data,setData]=useState([])


 const fetchData = async () => {
  try {
    const response = await axios.get("http://localhost:3000/students");
    setData(response.data);
  } catch (error) {
    console.log(error);
  }
};
  useEffect(() => {
    fetchData();
  }, []);
  
  const navigateMe = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

const handleSubmit = (e) => {
  e.preventDefault();

  const user = data.find(
    (item) =>
      item.email === form.email &&
      item.password === form.password
  );

  if (user) {
    localStorage.setItem("token", "loggedIn");
    navigateMe("/dashboard");
  } else {
    alert("Invalid Email or Password");
  }

  setForm({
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
              value={form.email}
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
              value={form.password}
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