import { useState } from "react";
import { Link } from "react-router-dom";
import { bookingServices, getBookingUrl } from "./bookingOptions";
import { fleetVehicles } from "./vehicleData";
import { getBookingRate } from "./vehicleRates";
import Footer from "./Footer";
import VehicleImage from "./VehicleImage";
import useCarousel from "./useCarousel";

const bestsellerNames = ["Range Rover Velar", "Lexus GX 460", "Toyota Hilux", "Mercedes-Benz GLE", "Lexus ES 350", "Toyota Prado 2025", "Toyota Land Cruiser", "Mercedes-Benz Viano", "Mercedes-Benz AMG G63"];
const bestsellers = bestsellerNames.map((name) => fleetVehicles.find((vehicle) => vehicle.name === name)).filter(Boolean);

const Bestsellers = () => {
  const { index: selected, move, select, interaction, manual } = useCarousel(bestsellers.length, 6000);
  const [service, setService] = useState(bookingServices[0]);
  const vehicle = bestsellers[selected];
  const rate = getBookingRate(vehicle.name, service);
  return (
    <>
      <section className="ride-section ride-container" {...interaction}>
        <p className="ride-eyebrow">The popular collection</p>
        <h1>Find your next favourite ride.</h1>
        <p>Explore our best sellers and compare estimates for your journey.</p>
        <label className="ride-field pricing-filter">Travel type<select value={service} onChange={(event) => setService(event.target.value)}>{bookingServices.map((option) => <option key={option}>{option}</option>)}</select></label>
        <div aria-live={manual ? "polite" : "off"}><article className="fleet-card fleet-card--carousel" key={vehicle.name}>
          <div className="fleet-photo"><div className="fleet-image-frame"><VehicleImage key={vehicle.name} src={vehicle.image} alt={vehicle.name} /></div></div>
          <div className="fleet-details"><p className="ride-eyebrow">{vehicle.category}</p><h2>{vehicle.name}</h2><p>{vehicle.description}</p><p className="fleet-price">{rate?.price ?? "Contact us for pricing"}</p><p>{rate?.label ?? service}</p><Link className="ride-button" to={getBookingUrl(vehicle.name, service)}>Book this ride</Link></div>
        </article></div>
        <div className="fleet-controls"><button type="button" aria-label="Previous best seller" onClick={() => move(-1)}>←</button><span>{selected + 1} / {bestsellers.length}</span><button type="button" aria-label="Next best seller" onClick={() => move(1)}>→</button></div>
        <div className="ride-filters bestseller-picker">{bestsellers.map((item, index) => <button type="button" key={item.name} aria-pressed={selected === index} className={selected === index ? "active" : ""} onClick={() => select(index)}>{item.name}</button>)}</div>
        <p className="ride-disclaimer">Prices are estimates and subject to confirmation. Proposed listings are subject to availability.</p>
      </section>
      <Footer />
    </>
  );
};

export default Bestsellers;
