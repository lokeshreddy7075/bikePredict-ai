import { useContext } from "react";

import Sidebar from "../components/Sidebar";

import { PredictionContext } from "../context/PredictionContext";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function Dashboard() {

  /* Context */

  const { predictions } =
    useContext(PredictionContext);

  /* Current User */

  const currentUserData =
    localStorage.getItem("currentUser");

  const currentUser =
    currentUserData
      ? JSON.parse(currentUserData)
      : {};

  /* User Predictions */

  const userPredictions =
    predictions.filter(
      (item)=>
        item.username ===
        currentUser?.username
    );

  /* Chart Data */

  const analyticsData =
    userPredictions.map(
      (item,index)=>({

        month: `P${index + 1}`,

        price: parseInt(
          item.predictedPrice.replace(
            /[₹, ]/g,
            ""
          )
        )

      })
    );

  return (

    <div className="min-h-screen bg-[#050816] text-white flex">

      {/* Sidebar */}

      <Sidebar />

      {/* Main */}

      <div className="ml-[250px] w-full p-10">

        {/* Heading */}

        <h1 className="text-5xl font-bold mb-10">

          Dashboard

        </h1>

        {/* Cards */}

        <div className="grid md:grid-cols-3 gap-6">

          {/* Total Predictions */}

          <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">

            <h1 className="text-gray-400 text-lg">

              Total Predictions

            </h1>

            <h1 className="text-4xl font-bold text-purple-500 mt-4">

              {userPredictions.length}

            </h1>

          </div>

          {/* Accuracy */}

          <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">

            <h1 className="text-gray-400 text-lg">

              Accuracy

            </h1>

            <h1 className="text-4xl font-bold text-green-500 mt-4">

              98%

            </h1>

          </div>

          {/* Latest Prediction */}

          <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">

            <h1 className="text-gray-400 text-lg">

              Latest Prediction

            </h1>

            <h1 className="text-2xl font-bold text-pink-500 mt-4">

              {userPredictions.length > 0

                ? userPredictions[
                    userPredictions.length - 1
                  ].predictedPrice

                : "₹ 0"}

            </h1>

          </div>

        </div>

        {/* Chart */}

        <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 mt-10">

          <h1 className="text-3xl font-bold mb-10">

            Prediction Analytics

          </h1>

          {userPredictions.length > 0 ? (

            <ResponsiveContainer
              width="100%"
              height={400}
            >

              <BarChart data={analyticsData}>

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="price"
                  fill="#7c3aed"
                  radius={[10,10,0,0]}
                />

              </BarChart>

            </ResponsiveContainer>

          ) : (

            <h1 className="text-gray-400 text-xl">

              No prediction data available

            </h1>

          )}

        </div>

        {/* Recent Predictions */}

        <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 mt-10">

          <h1 className="text-3xl font-bold mb-8">

            Recent Predictions

          </h1>

          {userPredictions.length > 0 ? (

            <div className="space-y-5">

              {userPredictions.map(
                (item,index)=>(

                  <div
                    key={index}
                    className="flex justify-between bg-[#1f2937] p-5 rounded-xl"
                  >

                    <div>

                      <h1 className="text-xl font-bold">

                        {item.brand} {item.model}

                      </h1>

                      <p className="text-gray-400">

                        {item.year} • {item.kmsDriven} KM

                      </p>

                    </div>

                    <h1 className="text-2xl font-bold text-purple-500">

                      {item.predictedPrice}

                    </h1>

                  </div>

                )
              )}

            </div>

          ) : (

            <h1 className="text-gray-400 text-xl">

              No predictions yet

            </h1>

          )}

        </div>

      </div>

    </div>

  );
}

export default Dashboard;