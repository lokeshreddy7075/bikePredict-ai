import {
  createContext,
  useState,
  useEffect
} from "react";

/* Context */

export const PredictionContext =
  createContext();

/* Provider */

function PredictionProvider({
  children
}) {

  /* Load Saved Predictions */

  const savedPredictions =
    JSON.parse(
      localStorage.getItem(
        "predictions"
      )
    ) || [];

  /* State */

  const [
    predictions,
    setPredictions
  ] = useState(savedPredictions);

  /* Save to LocalStorage */

  useEffect(() => {

    localStorage.setItem(
      "predictions",
      JSON.stringify(
        predictions
      )
    );

  }, [predictions]);

  return (

    <PredictionContext.Provider
      value={{
        predictions,
        setPredictions
      }}
    >

      {children}

    </PredictionContext.Provider>

  );
}

export default PredictionProvider;