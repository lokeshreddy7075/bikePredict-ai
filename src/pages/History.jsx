import { useContext, useState } from "react";

import Sidebar from "../components/Sidebar";

import { PredictionContext } from "../context/PredictionContext";

function History() {

  /* Context */

  const { predictions } =
    useContext(PredictionContext);

  /* Search */

  const [search, setSearch] =
    useState("");

  /* Filters */

  const [brandFilter, setBrandFilter] =
    useState("");

  const [yearFilter, setYearFilter] =
    useState("");

  const [ownerFilter, setOwnerFilter] =
    useState("");

  /* Filter Logic */

  const filteredPredictions =
    predictions.filter((item) => {

      return (

        item.brand
        .toLowerCase()
        .includes(search.toLowerCase())

        &&

        (brandFilter === ""
        || item.brand === brandFilter)

        &&

        (yearFilter === ""
        || item.year === yearFilter)

        &&

        (ownerFilter === ""
        || item.ownerType === ownerFilter)

      );

    });

  return (

    <div className="min-h-screen bg-[#050816] text-white flex">

      {/* Sidebar */}

      <Sidebar />

      {/* Main */}

      <div className="ml-[250px] w-full p-10">

        {/* Heading */}

        <h1 className="text-5xl font-bold mb-10">

          Prediction History

        </h1>

        {/* Search + Filters */}

        <div className="grid md:grid-cols-4 gap-5 mb-10">

          {/* Search */}

          <input
            type="text"
            placeholder="Search Yamaha..."
            value={search}
            onChange={(e)=>
              setSearch(e.target.value)
            }
            className="bg-[#111827] p-4 rounded-xl outline-none border border-gray-700"
          />

          {/* Brand Filter */}

          <select
            value={brandFilter}
            onChange={(e)=>
              setBrandFilter(e.target.value)
            }
            className="bg-[#111827] p-4 rounded-xl outline-none border border-gray-700"
          >

            <option value="">
              All Brands
            </option>

            <option>
              Yamaha
            </option>

            <option>
              Honda
            </option>

            <option>
              KTM
            </option>

            <option>
              Royal Enfield
            </option>

          </select>

          {/* Year Filter */}

          <input
            type="text"
            placeholder="Filter Year"
            value={yearFilter}
            onChange={(e)=>
              setYearFilter(e.target.value)
            }
            className="bg-[#111827] p-4 rounded-xl outline-none border border-gray-700"
          />

          {/* Owner Filter */}

          <select
            value={ownerFilter}
            onChange={(e)=>
              setOwnerFilter(e.target.value)
            }
            className="bg-[#111827] p-4 rounded-xl outline-none border border-gray-700"
          >

            <option value="">
              All Owners
            </option>

            <option>
              First Owner
            </option>

            <option>
              Second Owner
            </option>

          </select>

        </div>

        {/* Table */}

        <div className="bg-[#111827] rounded-3xl border border-gray-800 overflow-hidden">

          {/* Header */}

          <div className="grid grid-cols-6 bg-[#1f2937] p-5 text-lg font-semibold">

            <h1>Bike</h1>

            <h1>Year</h1>

            <h1>KM</h1>

            <h1>Owner</h1>

            <h1>Price</h1>

            <h1>Date</h1>

          </div>

          {/* Data */}

          {filteredPredictions.length > 0 ? (

            filteredPredictions.map((item,index)=>(

              <div
                key={index}
                className="grid grid-cols-6 p-5 border-t border-gray-800 hover:bg-[#1a2234] duration-300"
              >

                {/* Bike */}

                <h1>

                  {item.brand} {item.model}

                </h1>

                {/* Year */}

                <h1>

                  {item.year}

                </h1>

                {/* KM */}

                <h1>

                  {item.kmsDriven}

                </h1>

                {/* Owner */}

                <h1>

                  {item.ownerType}

                </h1>

                {/* Price */}

                <h1 className="text-purple-500 font-bold">

                  {item.predictedPrice}

                </h1>

                {/* Date */}

                <h1>

                  {item.date}

                </h1>

              </div>

            ))

          ) : (

            <div className="p-10 text-center text-gray-400 text-xl">

              No matching history found

            </div>

          )}

        </div>

      </div>

    </div>

  );
}

export default History;