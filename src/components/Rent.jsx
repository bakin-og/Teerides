import { useState } from "react";
import { useLocation } from "react-router-dom";
import { bookingServices, bookingVehicles, getBookingSelection, getPassengerLimit } from "./bookingOptions";
import { getBookingRate } from "./vehicleRates";
import Footer from "./Footer";

const nonBlankPattern = ".*\\S.*";

const today = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

const BookingForm = ({ search }) => {
  const selection = getBookingSelection(search);
  const [step, setStep] = useState(1);
  const [details, setDetails] = useState({
    vehicle: selection.carType,
    service: selection.rentalType,
    date: "",
    time: "",
    returnAt: "",
    passengers: "1",
    state: "",
    pickup: "",
    destination: "",
    flight: "",
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const passengerLimit = getPassengerLimit(details.vehicle);
  const rate = getBookingRate(details.vehicle, details.service);
  const airportTrip = details.service.toLowerCase().startsWith("airport");
  const minimumReturn = details.date && details.time ? `${details.date}T${details.time}` : undefined;

  const update = (event) => {
    const { name, value } = event.target;
    setDetails((current) => ({
      ...current,
      [name]: value,
      ...(name === "vehicle" ? { passengers: "1" } : {}),
    }));
    setWhatsappUrl("");
  };

  const next = (event) => {
    if (event.currentTarget.form.reportValidity()) setStep((current) => current + 1);
  };

  const submit = (event) => {
    event.preventDefault();
    const message = [
      "Hello, I would like to request a Tee Rides booking.",
      `Name: ${details.firstName} ${details.lastName}`,
      `Phone: ${details.phone}`,
      ...(details.email ? [`Email: ${details.email}`] : []),
      `Pickup: ${details.date} at ${details.time}`,
      ...(details.returnAt ? [`Return: ${details.returnAt.replace("T", " at ")}`] : []),
      `Vehicle: ${details.vehicle}`,
      `Service: ${details.service}`,
      `Passengers: ${details.passengers}`,
      `State: ${details.state}`,
      `Pickup location: ${details.pickup}`,
      `Destination: ${details.destination}`,
      ...(airportTrip && details.flight ? [`Flight details: ${details.flight}`] : []),
      `Estimated rate: ${rate?.price ?? "To be confirmed"}`,
      ...(rate ? [`Rate applies to: ${rate.label}`] : []),
    ].join("\n");
    const url = `https://wa.me/2347044052739?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="ride-container booking-layout">
      <div>
        <p className="ride-eyebrow">Your next journey</p>
        <h1>Book your ride</h1>
        <p>Tell us about your trip, review your details, then continue on WhatsApp.</p>
        <ol className="booking-steps" aria-label="Booking steps">
          {["Trip details", "Your details", "Review"].map((label, index) => <li key={label} aria-current={step === index + 1 ? "step" : undefined}>{index + 1}. {label}</li>)}
        </ol>
        <form className="booking-form" onSubmit={submit}>
          {step === 1 && <>
            <h2>Trip details</h2>
            <div className="booking-fields">
              <label className="ride-field">Booking date<input name="date" type="date" min={today()} value={details.date} onChange={update} required /></label>
              <label className="ride-field">Pickup time<input name="time" type="time" value={details.time} onChange={update} required /></label>
              <label className="ride-field">Vehicle<select name="vehicle" value={details.vehicle} onChange={update} required><option value="">Select a vehicle</option>{bookingVehicles.map((name) => <option key={name}>{name}</option>)}</select></label>
              <label className="ride-field">Travel type<select name="service" value={details.service} onChange={update} required><option value="">Select a service</option>{bookingServices.map((name) => <option key={name}>{name}</option>)}</select></label>
              <label className="ride-field">Passengers<input name="passengers" type="number" value={details.passengers} min="1" max={passengerLimit ?? undefined} onChange={update} required /><span>{passengerLimit ? `Up to ${passengerLimit} passengers; please confirm capacity.` : "Capacity will be confirmed by our team."}</span></label>
              <label className="ride-field">State<select name="state" value={details.state} onChange={update} required><option value="">Select a state</option><option>Lagos</option><option>Other state</option></select></label>
              <label className="ride-field">Pickup location<input name="pickup" value={details.pickup} onChange={update} placeholder="Where should we pick you up?" pattern={nonBlankPattern} title="Enter a pickup location, not just spaces." required /></label>
              <label className="ride-field">Destination<input name="destination" value={details.destination} onChange={update} placeholder="Where are you going?" pattern={nonBlankPattern} title="Enter a destination, not just spaces." required /></label>
              <label className="ride-field">Return date and time (optional)<input name="returnAt" type="datetime-local" min={minimumReturn} value={details.returnAt} onChange={update} /></label>
              {airportTrip && <label className="ride-field">Flight details (optional)<input name="flight" value={details.flight} onChange={update} placeholder="Airline, flight number or terminal" /></label>}
            </div>
            <button className="ride-button" type="button" onClick={next}>Continue to your details</button>
          </>}
          {step === 2 && <>
            <h2>Your details</h2>
            <div className="booking-fields">
              <label className="ride-field">First name<input name="firstName" value={details.firstName} onChange={update} autoComplete="given-name" pattern={nonBlankPattern} title="Enter your first name, not just spaces." required /></label>
              <label className="ride-field">Last name<input name="lastName" value={details.lastName} onChange={update} autoComplete="family-name" pattern={nonBlankPattern} title="Enter your last name, not just spaces." required /></label>
              <label className="ride-field">Phone number<input name="phone" type="tel" value={details.phone} onChange={update} autoComplete="tel" pattern={"\\+?[0-9]{7,15}"} title="Use 7 to 15 digits, optionally starting with +" required /></label>
              <label className="ride-field">Email (optional)<input name="email" type="email" value={details.email} onChange={update} autoComplete="email" /></label>
            </div>
            <div className="ride-actions"><button className="ride-button ride-button-outline" type="button" onClick={() => setStep(1)}>Back</button><button className="ride-button" type="button" onClick={next}>Review request</button></div>
          </>}
          {step === 3 && <>
            <h2>Review your request</h2>
            <dl className="booking-review">
              <div><dt>Ride</dt><dd>{details.vehicle} · {details.service}</dd></div>
              <div><dt>Pickup</dt><dd>{details.date} at {details.time} · {details.pickup}</dd></div>
              <div><dt>Destination</dt><dd>{details.destination}, {details.state}</dd></div>
              <div><dt>Passengers</dt><dd>{details.passengers}</dd></div>
              {details.returnAt && <div><dt>Return</dt><dd>{details.returnAt.replace("T", " at ")}</dd></div>}
              {airportTrip && details.flight && <div><dt>Flight</dt><dd>{details.flight}</dd></div>}
              <div><dt>Contact</dt><dd>{details.firstName} {details.lastName} · {details.phone}{details.email && ` · ${details.email}`}</dd></div>
              <div><dt>Estimate</dt><dd>{rate ? `${rate.price} · ${rate.label}` : "To be confirmed"}</dd></div>
            </dl>
            <p>Your request is not confirmed until our team replies. No copy is saved by this site.</p>
            <div className="ride-actions"><button className="ride-button ride-button-outline" type="button" onClick={() => setStep(2)}>Back</button><button className="ride-button" type="submit">Continue to WhatsApp</button></div>
            {whatsappUrl && <p role="status">If WhatsApp did not open, <a className="ride-text-link" href={whatsappUrl} target="_blank" rel="noreferrer">open your booking request</a>.</p>}
          </>}
        </form>
      </div>
      <aside className="booking-summary" aria-live="polite">
        <p className="ride-eyebrow">Your trip estimate</p>
        <h2>{rate?.price ?? "Choose a ride and service"}</h2>
        {rate && <p>{rate.label}</p>}
        <p>{details.vehicle || "Vehicle not selected"}</p><p>{details.service || "Service not selected"}</p>
        <p>Rates are estimates, not confirmed prices. Availability and your final quote will be confirmed by our team.</p>
        <a href="tel:+2347044052739">Need help? Call 0704 405 2739</a>
      </aside>
    </div>
  );
};

const Rent = () => {
  const { search } = useLocation();
  return <><div className="booking-arrival" key={search}><div className="booking-arrival-glow" aria-hidden="true" /><BookingForm search={search} /></div><Footer /></>;
};

export default Rent;
