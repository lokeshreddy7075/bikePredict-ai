import {
  FaHome,
  FaChartBar,
  FaMotorcycle,
  FaHistory,
  FaCog,
  FaUser,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus
} from "react-icons/fa";

import {
  useNavigate,
  useLocation
} from "react-router-dom";

import {
  useEffect,
  useState
} from "react";

function Sidebar() {

  const navigate = useNavigate();

  const location = useLocation();

  /* Token State */

  const [token, setToken] =
    useState(
      !!localStorage.getItem("token")
    );

  /* Check Token */

  useEffect(() => {

    const storedToken =
      localStorage.getItem("token");

    setToken(!!storedToken);

  }, [location.pathname]);

  /* Logout */

  const logoutHandler = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "currentUser"
    );

    setToken(false);

    window.location.href =
      "/login";

  };

  return (

    <div className="w-[250px] min-h-screen bg-[#0f172a] text-white p-5 sticky top-0 border-r border-gray-800 flex flex-col justify-between">

      {/* Top Section */}

      <div>

        {/* Logo */}

        <h1 className="text-3xl font-bold text-purple-500 mb-10">

          BikePredict

        </h1>

        {/* Menu */}

        <ul className="space-y-4">

          {/* Home */}

          <li
            onClick={() => navigate("/")}
            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer duration-300 ${
              location.pathname === "/"
              ? "bg-purple-600"
              : "hover:bg-purple-600"
            }`}
          >

            <FaHome className="text-xl" />

            <span className="text-lg">

              Home

            </span>

          </li>

          {/* Dashboard */}

          <li
            onClick={() => navigate("/dashboard")}
            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer duration-300 ${
              location.pathname === "/dashboard"
              ? "bg-purple-600"
              : "hover:bg-purple-600"
            }`}
          >

            <FaChartBar className="text-xl" />

            <span className="text-lg">

              Dashboard

            </span>

          </li>

          {/* Predict */}

          <li
            onClick={() => navigate("/predict")}
            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer duration-300 ${
              location.pathname === "/predict"
              ? "bg-purple-600"
              : "hover:bg-purple-600"
            }`}
          >

            <FaMotorcycle className="text-xl" />

            <span className="text-lg">

              Predict Price

            </span>

          </li>

          {/* History */}

          <li
            onClick={() => navigate("/history")}
            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer duration-300 ${
              location.pathname === "/history"
              ? "bg-purple-600"
              : "hover:bg-purple-600"
            }`}
          >

            <FaHistory className="text-xl" />

            <span className="text-lg">

              History

            </span>

          </li>

          {/* Profile */}

          <li
            onClick={() => navigate("/profile")}
            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer duration-300 ${
              location.pathname === "/profile"
              ? "bg-purple-600"
              : "hover:bg-purple-600"
            }`}
          >

            <FaUser className="text-xl" />

            <span className="text-lg">

              Profile

            </span>

          </li>

          {/* Settings */}

          <li
            className="flex items-center gap-3 hover:bg-purple-600 p-4 rounded-xl cursor-pointer duration-300"
          >

            <FaCog className="text-xl" />

            <span className="text-lg">

              Settings

            </span>

          </li>

        </ul>

      </div>

      {/* Bottom Section */}

      <div>

        {/* AI Card */}

        <div className="bg-[#111827] p-5 rounded-2xl border border-gray-700 mb-5">

          <h1 className="text-xl font-bold text-purple-500">

            AI Powered

          </h1>

          <p className="text-gray-400 mt-3 leading-7">

            Predict accurate bike resale prices using Machine Learning.

          </p>

          <button
            onClick={() => navigate("/predict")}
            className="mt-5 bg-purple-600 w-full py-3 rounded-xl hover:bg-purple-700 duration-300"
          >

            Start Prediction

          </button>

        </div>

        {/* Auth Buttons */}

        {token ? (

          <button
            onClick={logoutHandler}
            className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 py-4 rounded-xl duration-300"
          >

            <FaSignOutAlt />

            Logout

          </button>

        ) : (

          <div className="space-y-4">

            {/* Login */}

            <button
              onClick={() => navigate("/login")}
              className="w-full flex items-center justify-center gap-3 bg-purple-600 hover:bg-purple-700 py-4 rounded-xl duration-300"
            >

              <FaSignInAlt />

              Login

            </button>

            {/* Register */}

            <button
              onClick={() => navigate("/register")}
              className="w-full flex items-center justify-center gap-3 bg-[#1f2937] hover:bg-[#2b3548] py-4 rounded-xl duration-300"
            >

              <FaUserPlus />

              Register

            </button>

          </div>

        )}

      </div>

    </div>

  );

}

export default Sidebar;