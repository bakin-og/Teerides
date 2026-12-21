import React from "react";
import { useNavigate } from "react-router-dom";

const Notfound = () => {
  const navigate = useNavigate();

  return (
    <div className="container p-3 mt-3 text-center">
      <h1>Page not found</h1>
      <button
        className="p-2"
        onClick={() => {
          navigate("/");
        }}
      >
        Go to home page
      </button>
    </div>
  );
};

export default Notfound;
