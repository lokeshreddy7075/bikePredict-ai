import { useState } from "react";

import axios from "axios";

function Login() {

  /* Form State */

  const [data, setData] = useState({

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

        "http://127.0.0.1:5000/login",

        data

      );

      /* Success Alert */

      alert(

        response.data.message

      );

      /* Save Token */

      localStorage.setItem(

        "token",

        response.data.token

      );

      /* Save Current User */

      const userData = {

        username:

          response.data.username ||

          data.email.split("@")[0],

        email:

          response.data.email ||

          data.email

      };

      localStorage.setItem(

        "currentUser",

        JSON.stringify(userData)

      );

      /* Redirect + Refresh */

      window.location.href = "/dashboard";

    }

    catch(error) {

      console.log(error);

      alert("Login Failed");

    }

  };

  return (

    <div className="min-h-screen bg-[#050816] flex justify-center items-center">

      {/* Login Form */}

      <form

        onSubmit={submitHandler}

        className="bg-[#111827] p-10 rounded-3xl w-[450px] border border-gray-800"

      >

        {/* Heading */}

        <h1 className="text-4xl font-bold text-white mb-10 text-center">

          Login

        </h1>

        {/* Email */}

        <input

          type="email"

          name="email"

          value={data.email}

          placeholder="Email"

          onChange={changeHandler}

          className="w-full mb-5 bg-[#1f2937] p-4 rounded-xl outline-none text-white"

          required

        />

        {/* Password */}

        <input

          type="password"

          name="password"

          value={data.password}

          placeholder="Password"

          onChange={changeHandler}

          className="w-full mb-8 bg-[#1f2937] p-4 rounded-xl outline-none text-white"

          required

        />

        {/* Login Button */}

        <button

          type="submit"

          className="w-full bg-purple-600 hover:bg-purple-700 py-4 rounded-xl text-white text-lg font-semibold duration-300"

        >

          Login

        </button>

        {/* Register */}

        <p className="text-gray-400 text-center mt-6">

          Don't have an account?

          <span

            onClick={() =>

              window.location.href = "/register"

            }

            className="text-purple-500 cursor-pointer ml-2"

          >

            Register

          </span>

        </p>

      </form>

    </div>

  );

}

export default Login;