import React from "react";
import img1 from "../images/img1.JPG";
import img2 from "../images/img4.JPG";
import img3 from "../images/img5.JPG";
import { Link } from "react-router-dom";

const Third = () => {
  return (
    <div className="container mt-4 p-3 third">
      <div className="row g-0 position-relative">
        <div className="col-md-6 mb-md-0 p-md-4 thirdimg">
          <img src={img1} className="w-100" alt="" />
          <img src={img2} className="w-100" alt="" loading="lazy" />
          <img src={img3} className="w-100" alt="" loading="lazy" />
        </div>
        <div className="col-md-6 p-3 ps-md-0">
          <h1>Travel on your terms.</h1>
          <p className="mt-2 p-3 text-center">
            Enjoy to travel today on your own schedule without worry. Book your
            stress-free rides with our Hilux, you deserve comfort at all times.
          </p>
          <ul className="list-group p-3">
            <li className="list-group-item">Book Class</li>
            <li className="list-group-item">Book Elegance</li>
            <li className="list-group-item">Book Safety</li>
            <li className="list-group-item">Book Comfort</li>
            <li className="list-group-item">Book Affordability</li>
          </ul>
        </div>
        <div className="text-end p-3">
            <Link className="ride-button" to="/lagos">
              Explore Lagos
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Third;
