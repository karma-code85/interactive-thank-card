import React, { useState } from "react";
import BtnLink from "./component/Button";

export default function App() {
  const [rating, setRating] = useState(null);
  const [submitted, setSubmitted] = useState(false);

 
  function handleSubmit() {
    if (rating) {
      setSubmitted(true); 
    } else {
      alert("Please select rating first!");
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-black">
      <div className="bg-neutral-800 w-80 text-white shadow-lg rounded-xl p-6 space-y-4 text-center">

        {!submitted ? (
          
          <>
            <BtnLink src="/images/icon-star.svg" />
            <h1 className="font-extrabold text-left text-lg">How did we do?</h1>
            <p className="text-sm text-gray-300 mb-4 text-left">
              Please let us know how we did with your support request. 
              All feedback is appreciated to help us improve our offering!
            </p>

            <div className="flex justify-between mb-4">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  onClick={() => setRating(num)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition
                    ${rating === num ? "bg-yellow-500 text-black" : "bg-gray-700 hover:bg-gray-500"}`}
                >
                  {num}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full py-2 transition"
            >
              Submit
            </button>
          </>
        ) : (
         
          <>
            <img
              src="/images/illustration-thank-you.svg"
              alt="thank you"
              className="mx-auto mb-4"
            />
            <div className="bg-gray-700 text-yellow-400 rounded-full px-4 py-2 inline-block mb-4">
              You selected {rating} out of 5
            </div>
            <h1 className="font-extrabold text-xl mb-2">Thank you!</h1>
            <p className="text-sm text-gray-300">
              We appreciate you taking the time to give a rating. 
              If you ever need more support, don't hesitate to get in touch!
            </p>
          </>
        )}
      </div>
    </div>
  );
}
