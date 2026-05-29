import { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  /* Form State */

  const [data, setData] = useState({
    username: "",
    email: "",
    password: ""
  });

  /* Handle Input */

  const changeHandler = (e) => {

    setData({
      ...data,
      [e.target.name]: e.target.value
    });

  };

  /* Submit */

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/register",
        data
      );

      /* Save User */

      localStorage.setItem(
        "user",
        JSON.stringify(data)
      );

      alert(response.data.message);

      /* Redirect */

      navigate("/login");

    }

    catch(error) {

      console.log(error);

      alert("Registration Failed");

    }

  };

  return (

    <div className="min-h-screen bg-[#050816] flex justify-center items-center">

      {/* Form */}

      <form
        onSubmit={submitHandler}
        className="bg-[#111827] p-10 rounded-3xl w-[450px] border border-gray-800"
      >

        {/* Title */}

        <h1 className="text-4xl font-bold text-white mb-10 text-center">

          Register

        </h1>

        {/* Username */}

        <input
          type="text"
          name="username"
          value={data.username}
          placeholder="Username"
          onChange={changeHandler}
          className="w-full mb-5 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
        />

        {/* Email */}

        <input
          type="email"
          name="email"
          value={data.email}
          placeholder="Email"
          onChange={changeHandler}
          className="w-full mb-5 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
        />

        {/* Password */}

        <input
          type="password"
          name="password"
          value={data.password}
          placeholder="Password"
          onChange={changeHandler}
          className="w-full mb-8 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
        />

        {/* Register Button */}

        <button
          type="submit"
          className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-xl text-white text-lg font-semibold duration-300"
        >

          Register

        </button>

        {/* Login Link */}

        <p className="text-gray-400 text-center mt-6">

          Already have an account?

          <span
            onClick={() => navigate("/login")}
            className="text-purple-500 cursor-pointer ml-2"
          >

            Login

          </span>

        </p>

      </form>

    </div>

  );
}

export default Register;