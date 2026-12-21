import { useState } from "react";
import { Link } from "react-router-dom";
import { bookingServices, getBookingUrl } from "./bookingOptions";
import { fleetVehicles } from "./vehicleData";
import { formatNairaRate, getBookingRate, vehicleRates } from "./vehicleRates";
import Footer from "./Footer";
import VehicleImage from "./VehicleImage";

const categories = [
  ["all", "All vehicles"],
  ["sedan", "Sedans"],
  ["suv", "SUVs"],
  ["premium", "Premium"],
  ["group", "Group travel"],
  ["pickup", "Pickups"],
];

const Pricing = () => {
  const [service, setService] = useState(bookingServices[0]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const vehicles = fleetVehicles.filter((vehicle) =>
    (category === "all" || vehicle.filters.includes(category)) &&
    `${vehicle.name} ${vehicle.category}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <section className="ride-section ride-container pricing-page" id="pricediv">
        <div className="pricing-hero">
          <div>
            <p className="ride-eyebrow">Rental pricing · Plan your journey</p>
            <h1>Find the right ride, at a glance.</h1>
            <p>Compare vehicles and estimated rates for your journey, then bring your selection straight to the booking form.</p>
          </div>
          <div className="pricing-hero-note"><span>Good to know</span><p>Prices shown are estimates, not confirmed rates. Availability, passenger capacity and your final quote are confirmed by our team.</p><Link to="/contact#contact-details">Need help planning? →</Link></div>
        </div>
        <div className="pricing-selector">
          <div><p className="ride-eyebrow">Make it yours</p><h2>Choose your journey</h2><p>Choose a travel type to update the estimated price on every card.</p></div>
          <div className="pricing-inputs">
            <label className="ride-field">Travel type
              <select value={service} onChange={(event) => setService(event.target.value)}>{bookingServices.map((option) => <option key={option}>{option}</option>)}</select>
            </label>
            <label className="ride-field">Vehicle type
              <select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
            </label>
            <label className="ride-field">Search vehicles
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="e.g. Toyota" />
            </label>
          </div>
        </div>
        <div className="pricing-results-heading" id="pricing-items"><div><p className="ride-eyebrow">The collection</p><h2>Compare your options</h2></div><p aria-live="polite">{vehicles.length} {vehicles.length === 1 ? "vehicle" : "vehicles"} · {service}</p></div>
        <p className="pricing-results-note">Inter-state estimates are for drop-off and start from the amount shown. Contact us for return trips and a final quote.</p>
        <div className="pricing-grid">
          {vehicles.map((vehicle) => {
            const rate = getBookingRate(vehicle.name, service);
            return <article className="pricing-card" key={vehicle.name}>
              <div className="pricing-photo"><VehicleImage src={vehicle.image} alt="" loading="lazy" /></div>
              <p className="ride-eyebrow">{vehicle.category}</p>
              <h2>{vehicle.name}</h2>
              <p className="pricing-description">{vehicle.description}</p>
              <dl className="pricing-specs"><div><dt>Passengers</dt><dd>{vehicle.seats}</dd></div><div><dt>Best for</dt><dd>{vehicle.bestFor}</dd></div></dl>
              <div className="pricing-rate">
                <span>Estimated rate</span>
                <p className="pricing-amount">{rate?.price ?? "Contact us for pricing"}</p>
                <span>{rate?.label ?? service}</span>
              </div>
              {vehicle.isProposed && <p className="ride-disclaimer">Proposed listing; confirm availability.</p>}
              <Link className="ride-button pricing-book" to={getBookingUrl(vehicle.name, service)} aria-label={`Book ${vehicle.name} for ${service}`}>Book this ride <span aria-hidden="true">↗</span></Link>
              <details className="pricing-rate-details">
                <summary>View all estimated rates</summary>
                <ul>{bookingServices.map((option) => {
                  const optionRate = getBookingRate(vehicle.name, option);
                  return <li key={option}><div><span>{optionRate?.label ?? option}</span><strong>{optionRate?.price ?? "Contact us"}</strong></div><Link to={getBookingUrl(vehicle.name, option)} aria-label={`Book ${vehicle.name} for ${option}`}>Book <span aria-hidden="true">↗</span></Link></li>;
                })}</ul>
              </details>
            </article>;
          })}
        </div>
        {vehicles.length === 0 && <div className="pricing-empty"><h2>No vehicles found.</h2><p>Try a different search or vehicle type.</p><button className="ride-button ride-button-outline" type="button" onClick={() => { setSearch(""); setCategory("all"); }}>Clear filters</button></div>}
        <section className="escort-pricing">
          <p className="ride-eyebrow">Additional service</p>
          <h2>Hilux escort service</h2>
          <p>These are estimates. Contact our team to confirm availability, service details and the final price for your journey.</p>
          <dl>{vehicleRates["Hilux escort service"].map(([label, price]) => <div key={label}><dt>{label}</dt><dd>{formatNairaRate(price)}</dd></div>)}</dl>
          <Link className="ride-button ride-button-outline" to="/contact#contact-details">Contact the team</Link>
        </section>
      </section>
      <Footer />
    </>
  );
};

export default Pricing;
