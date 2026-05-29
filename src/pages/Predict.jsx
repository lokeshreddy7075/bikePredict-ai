import { useState, useContext } from "react";

import axios from "axios";

import { PredictionContext } from "../context/PredictionContext";

function Predict() {

  /* Context */

  const {
    predictions,
    setPredictions
  } = useContext(PredictionContext);

  /* Form State */

  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    kmsDriven: "",
    fuelType: "",
    ownerType: ""
  });

  /* Price */

  const [price, setPrice] = useState("");

  /* Recommendation */

  const [recommendation, setRecommendation] =
    useState("");

  /* Loading */

  const [loading, setLoading] = useState(false);

  /* Handle Input */

  const changeHandler = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  /* Submit */

  const submitHandler = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      /* API */

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        formData
      );

      /* Predicted Price */

      const predictedPrice =
        `₹ ${response.data.predicted_price}`;

      /* Current User */

      const currentUserData =
        localStorage.getItem(
          "currentUser"
        );

      const currentUser =
        currentUserData
          ? JSON.parse(currentUserData)
          : {};

      /* New Prediction */

      const newPrediction = {

        username:
          currentUser?.username || "",

        ...formData,

        predictedPrice,

        date:
          new Date()
          .toLocaleDateString()

      };

      /* Update Predictions */

      const updatedPredictions = [

        ...predictions,

        newPrediction

      ];

      /* Save */

      setPredictions(
        updatedPredictions
      );

      localStorage.setItem(
        "predictions",
        JSON.stringify(
          updatedPredictions
        )
      );

      /* Set Price */

      setPrice(predictedPrice);

      /* AI Recommendation */

      if(formData.brand === "KTM") {

        setRecommendation(
          "High resale demand. Best time to sell within 6 months."
        );

      }

      else if(formData.brand === "Royal Enfield") {

        setRecommendation(
          "Excellent long-term resale value. Hold for 1 more year."
        );

      }

      else if(formData.brand === "Yamaha") {

        setRecommendation(
          "Stable market value. Good time to sell now."
        );

      }

      else {

        setRecommendation(
          "Moderate resale demand. Maintain bike condition for better price."
        );

      }

      /* Clear Form */

      setFormData({
        brand: "",
        model: "",
        year: "",
        kmsDriven: "",
        fuelType: "",
        ownerType: ""
      });

      setLoading(false);

    }

    catch(error) {

      console.log(error);

      setLoading(false);

    }

  };

  return (

    <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 w-full">

      {/* Title */}

      <h1 className="text-4xl font-bold text-white mb-10">

        Enter Bike Details

      </h1>

      {/* Form */}

      <form onSubmit={submitHandler}>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Brand */}

          <div>

            <label className="text-gray-400">

              Brand

            </label>

            <select
              name="brand"
              value={formData.brand}
              onChange={changeHandler}
              className="w-full mt-2 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
            >

              <option value="">
                Select Brand
              </option>

              <option>
                Yamaha
              </option>

              <option>
                Honda
              </option>

              <option>
                Royal Enfield
              </option>

              <option>
                KTM
              </option>

            </select>

          </div>

          {/* Model */}

          <div>

            <label className="text-gray-400">

              Model

            </label>

            <input
              type="text"
              name="model"
              value={formData.model}
              placeholder="R15 V4"
              onChange={changeHandler}
              className="w-full mt-2 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
            />

          </div>

          {/* Year */}

          <div>

            <label className="text-gray-400">

              Year

            </label>

            <input
              type="number"
              name="year"
              value={formData.year}
              placeholder="2022"
              onChange={changeHandler}
              className="w-full mt-2 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
            />

          </div>

          {/* KM */}

          <div>

            <label className="text-gray-400">

              KM Driven

            </label>

            <input
              type="number"
              name="kmsDriven"
              value={formData.kmsDriven}
              placeholder="15000"
              onChange={changeHandler}
              className="w-full mt-2 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
            />

          </div>

          {/* Fuel */}

          <div>

            <label className="text-gray-400">

              Fuel Type

            </label>

            <select
              name="fuelType"
              value={formData.fuelType}
              onChange={changeHandler}
              className="w-full mt-2 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
            >

              <option value="">
                Select Fuel
              </option>

              <option>
                Petrol
              </option>

              <option>
                Electric
              </option>

            </select>

          </div>

          {/* Owner */}

          <div>

            <label className="text-gray-400">

              Owner Type

            </label>

            <select
              name="ownerType"
              value={formData.ownerType}
              onChange={changeHandler}
              className="w-full mt-2 bg-[#1f2937] p-4 rounded-xl outline-none text-white"
            >

              <option value="">
                Select Owner
              </option>

              <option>
                First Owner
              </option>

              <option>
                Second Owner
              </option>

            </select>

          </div>

        </div>

        {/* Button */}

        <button
          type="submit"
          className="w-full mt-10 bg-purple-600 hover:bg-purple-700 duration-300 py-4 rounded-xl text-lg font-semibold"
        >

          {loading
            ? "Predicting..."
            : "Predict Price"}

        </button>

      </form>

      {/* Result */}

      {price && (

        <div className="mt-10 bg-[#1f2937] p-8 rounded-2xl border border-purple-600">

          <h1 className="text-2xl text-gray-300">

            Predicted Bike Price

          </h1>

          <h1 className="text-5xl font-bold text-purple-500 mt-5">

            {price}

          </h1>

          <p className="text-gray-400 mt-4">

            Based on Machine Learning analysis

          </p>

        </div>

      )}

      {/* Recommendation */}

      {recommendation && (

        <div className="mt-8 bg-[#1f2937] p-8 rounded-2xl border border-green-600">

          <h1 className="text-3xl font-bold text-green-500">

            AI Recommendation

          </h1>

          <p className="text-gray-300 mt-5 text-lg leading-8">

            {recommendation}

          </p>

        </div>

      )}

    </div>

  );
}

export default Predict;