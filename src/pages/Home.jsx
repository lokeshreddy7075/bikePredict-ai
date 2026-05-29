import { FaMotorcycle } from "react-icons/fa";

import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";

import PredictionForm from "./Predict";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="min-h-screen bg-[#050816] text-white flex">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="ml-[250px] w-full">

        {/* Navbar */}

        <nav className="flex items-center justify-between px-10 py-5 border-b border-gray-800">

          {/* Logo */}

          <h1 className="text-3xl font-bold text-purple-500 flex items-center gap-2">

            <FaMotorcycle />

            BikePredict

          </h1>

          {/* Right Side */}

          <div className="flex items-center gap-5">

            <input
              type="text"
              placeholder="Search bikes..."
              className="bg-[#111827] px-5 py-3 rounded-xl outline-none w-[300px]"
            />


          </div>

        </nav>

        {/* Hero Section */}

        <div className="grid md:grid-cols-2 items-center px-10 py-16 gap-10">

          {/* Left Section */}

          <motion.div
            initial={{ opacity:0, x:-100 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:1 }}
          >

            <h1 className="text-6xl font-bold leading-tight">

              Predict the Best

              <span className="text-purple-500"> Price </span>

              for Your Bike

            </h1>

            <p className="text-gray-400 mt-6 text-lg leading-8">

              AI powered bike resale prediction system using
              Machine Learning technology for accurate
              market analysis and smart pricing.

            </p>

            {/* Buttons */}

            <div className="mt-8 flex gap-5">

              <button
                onClick={() => navigate("/predict")}
                className="bg-purple-600 px-7 py-3 rounded-xl hover:bg-purple-700 duration-300 shadow-lg"
              >

                Predict Now

              </button>

              <button className="border border-gray-600 px-7 py-3 rounded-xl hover:bg-[#111827] duration-300">

                Explore

              </button>

            </div>

            {/* Stats */}

            <div className="flex gap-10 mt-12">

              <div>

                <h1 className="text-3xl font-bold text-purple-500">
                  10K+
                </h1>

                <p className="text-gray-400">
                  Predictions
                </p>

              </div>

              <div>

                <h1 className="text-3xl font-bold text-purple-500">
                  98%
                </h1>

                <p className="text-gray-400">
                  Accuracy
                </p>

              </div>

              <div>

                <h1 className="text-3xl font-bold text-purple-500">
                  5K+
                </h1>

                <p className="text-gray-400">
                  Users
                </p>

              </div>

            </div>

          </motion.div>

          {/* Right Section */}

          <motion.div
            initial={{ opacity:0, x:100 }}
            animate={{ opacity:1, x:0 }}
            transition={{ duration:1 }}
            className="flex justify-center"
          >

            <img
              src="https://images.unsplash.com/photo-1558981806-ec527fa84c39"
              alt="bike"
              className="w-[550px] h-[400px] object-cover rounded-3xl shadow-2xl border border-gray-700"
            />

          </motion.div>

        </div>

        {/* Feature Cards */}

        <div className="grid md:grid-cols-3 gap-8 px-10 pb-16">

          {/* Card 1 */}

          <div className="bg-[#111827] p-8 rounded-2xl border border-gray-800 hover:scale-105 duration-300">

            <h1 className="text-2xl font-bold text-purple-500">
              AI Prediction
            </h1>

            <p className="text-gray-400 mt-4 leading-7">

              Predict accurate resale value using advanced
              machine learning algorithms.

            </p>

          </div>

          {/* Card 2 */}

          <div className="bg-[#111827] p-8 rounded-2xl border border-gray-800 hover:scale-105 duration-300">

            <h1 className="text-2xl font-bold text-purple-500">
              Market Analysis
            </h1>

            <p className="text-gray-400 mt-4 leading-7">

              Analyze current bike market trends and resale
              demand instantly.

            </p>

          </div>

          {/* Card 3 */}

          <div className="bg-[#111827] p-8 rounded-2xl border border-gray-800 hover:scale-105 duration-300">

            <h1 className="text-2xl font-bold text-purple-500">
              Smart Dashboard
            </h1>

            <p className="text-gray-400 mt-4 leading-7">

              Track prediction history and manage your bikes
              efficiently.

            </p>

          </div>

        </div>

        {/* Prediction Form Section */}

        <div className="px-10 pb-20">

          <PredictionForm />

        </div>

      </div>

    </div>

  );
}

export default Home;