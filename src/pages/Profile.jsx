import Sidebar from "../components/Sidebar";

import {
  FaUser,
  FaEnvelope,
  FaMotorcycle,
  FaChartLine
} from "react-icons/fa";

function Profile() {

  /* Current User */

  const currentUserData =
    localStorage.getItem(
      "currentUser"
    );

  const user =
    currentUserData
      ? JSON.parse(currentUserData)
      : {};

  /* Predictions */

  const allPredictions =
    JSON.parse(
      localStorage.getItem(
        "predictions"
      )
    ) || [];

  /* User Predictions */

  const predictions =
    allPredictions.filter(
      (item)=>
        item.username ===
        user?.username
    );

  return (

    <div className="min-h-screen bg-[#050816] text-white flex">

      {/* Sidebar */}

      <Sidebar />

      {/* Main */}

      <div className="ml-[250px] w-full p-10">

        {/* Heading */}

        <h1 className="text-5xl font-bold mb-10">

          My Profile

        </h1>

        {/* Profile Card */}

        <div className="bg-[#111827] rounded-3xl border border-gray-800 p-10">

          {/* Top Section */}

          <div className="flex items-center gap-8">

            {/* Avatar */}

            <div className="w-[120px] h-[120px] rounded-full bg-purple-600 flex items-center justify-center text-5xl">

              <FaUser />

            </div>

            {/* User Info */}

            <div>

              <h1 className="text-4xl font-bold">

                {user?.username || "No User"}

              </h1>

              <p className="text-gray-400 mt-3 text-lg">

                {user?.email || "No Email"}

              </p>

            </div>

          </div>

          {/* Stats */}

          <div className="grid md:grid-cols-3 gap-8 mt-12">

            {/* Predictions */}

            <div className="bg-[#1f2937] p-6 rounded-2xl">

              <div className="flex items-center gap-4">

                <FaChartLine className="text-3xl text-purple-500" />

                <div>

                  <h1 className="text-3xl font-bold">

                    {predictions.length}

                  </h1>

                  <p className="text-gray-400">

                    Predictions

                  </p>

                </div>

              </div>

            </div>

            {/* Favorite Brand */}

            <div className="bg-[#1f2937] p-6 rounded-2xl">

              <div className="flex items-center gap-4">

                <FaMotorcycle className="text-3xl text-purple-500" />

                <div>

                  <h1 className="text-2xl font-bold">

                    Yamaha

                  </h1>

                  <p className="text-gray-400">

                    Favorite Brand

                  </p>

                </div>

              </div>

            </div>

            {/* Account */}

            <div className="bg-[#1f2937] p-6 rounded-2xl">

              <div className="flex items-center gap-4">

                <FaEnvelope className="text-3xl text-purple-500" />

                <div>

                  <h1 className="text-xl font-bold">

                    Active User

                  </h1>

                  <p className="text-gray-400">

                    Verified Account

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Recent Predictions */}

          <div className="mt-12">

            <h1 className="text-3xl font-bold mb-8">

              Recent Predictions

            </h1>

            {predictions.length > 0 ? (

              <div className="space-y-5">

                {predictions.map(
                  (item,index)=>(

                    <div
                      key={index}
                      className="bg-[#1f2937] p-5 rounded-2xl flex justify-between items-center"
                    >

                      {/* Left */}

                      <div>

                        <h1 className="text-2xl font-bold">

                          {item.brand}
                          {" "}
                          {item.model}

                        </h1>

                        <p className="text-gray-400 mt-2">

                          {item.year}
                          {" • "}
                          {item.kmsDriven}
                          {" KM"}

                        </p>

                      </div>

                      {/* Price */}

                      <h1 className="text-3xl font-bold text-purple-500">

                        {item.predictedPrice}

                      </h1>

                    </div>

                  )
                )}

              </div>

            ) : (

              <h1 className="text-gray-400 text-xl">

                No predictions available

              </h1>

            )}

          </div>

        </div>

      </div>

    </div>

  );
}

export default Profile;