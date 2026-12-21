import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router-dom";
import { fleetVehicles } from "./vehicleData";
import { getBookingUrl } from "./bookingOptions";
import { getStartingBookingRate } from "./vehicleRates";
import VehicleImage from "./VehicleImage";

const filters = [
  ["all", "All rides"],
  ["sedan", "Sedans"],
  ["suv", "SUVs"],
  ["premium", "Premium"],
  ["group", "Group travel"],
  ["pickup", "Pickups"],
];

const Body = ({ featured = false }) => {
  const [filter, setFilter] = useState("all");
  const [index, setIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const vehicles = featured ? fleetVehicles.slice(0, 5) : fleetVehicles.filter((vehicle) => filter === "all" || vehicle.filters.includes(filter));
  const cardId = featured ? "featured-vehicle" : "fleet-vehicle";

  const changeFilter = (value) => {
    setFilter(value);
    setIndex(0);
    setPhotoIndex(0);
  };
  const move = (offset) => {
    setIndex((current) => Math.min(Math.max(current + offset, 0), vehicles.length - 1));
    setPhotoIndex(0);
  };
  const canGo = (direction) => index + direction >= 0 && index + direction < vehicles.length;

  // Drag state lives in refs and a CSS variable so dragging never re-renders React.
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const frameRef = useRef(0);
  const setOffset = (dx) => trackRef.current?.style.setProperty("--dx", `${dx}px`);

  // Slides the track one card across, then swaps the data and re-centres the track without a visible jump.
  const go = (direction, startDx = 0) => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport || dragRef.current?.busy || !canGo(direction)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      move(direction);
      return;
    }
    dragRef.current = { busy: true };
    const width = viewport.offsetWidth;
    const slide = track.animate(
      [{ transform: `translate3d(calc(-100% / 3 + ${startDx}px), 0, 0)` }, { transform: `translate3d(calc(-100% / 3 + ${-direction * width}px), 0, 0)` }],
      { duration: 480, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" },
    );
    slide.onfinish = () => {
      // Commit the new center slide before removing the animation to avoid a visible jump.
      flushSync(() => move(direction));
      slide.cancel();
      setOffset(0);
      dragRef.current = null;
    };
  };

  const startDrag = (event) => {
    if (event.button > 0 || event.target.closest("a, button") || dragRef.current?.busy) return;
    dragRef.current = { id: event.pointerId, x: event.clientX, dx: 0, locked: false, last: event.clientX, time: performance.now(), velocity: 0 };
  };
  const moveDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = (event.clientX - drag.x) * (canGo(event.clientX < drag.x ? 1 : -1) ? 1 : 0.25);
    if (!drag.locked) {
      if (Math.abs(dx) < 8) return;
      drag.locked = true;
      viewportRef.current.setPointerCapture(event.pointerId);
      viewportRef.current.classList.add("is-dragging");
    }
    const now = performance.now();
    drag.velocity = (event.clientX - drag.last) / Math.max(now - drag.time, 1);
    drag.last = event.clientX;
    drag.time = now;
    drag.dx = dx;
    if (!frameRef.current) frameRef.current = requestAnimationFrame(() => { frameRef.current = 0; setOffset(drag.dx); });
  };
  const endDrag = (event) => {
    const drag = dragRef.current;
    const viewport = viewportRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    viewport.classList.remove("is-dragging");
    const direction = drag.dx < 0 ? 1 : -1;
    const flick = Math.abs(drag.velocity) > 0.5 && Math.abs(drag.dx) > 24;
    if (!drag.locked || !canGo(direction) || (Math.abs(drag.dx) < Math.min(110, viewport.offsetWidth * 0.2) && !flick)) {
      dragRef.current = null;
      trackRef.current.animate([{ transform: `translate3d(calc(-100% / 3 + ${drag.dx}px), 0, 0)` }, { transform: "translate3d(calc(-100% / 3), 0, 0)" }], { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" });
      setOffset(0);
      return;
    }
    dragRef.current = null;
    go(direction, drag.dx);
  };

  const renderSlide = (vehicle, slideIndex) => {
    const isCurrent = slideIndex === index;
    const photo = vehicle.photos[isCurrent ? photoIndex : 0] ?? vehicle.photos[0];
    const rate = getStartingBookingRate(vehicle.name);
    return (
      <article className="fleet-card fleet-card--carousel fleet-slide" key={vehicle.name} id={isCurrent ? cardId : undefined} aria-live={isCurrent ? "polite" : undefined} aria-hidden={isCurrent ? undefined : true} inert={isCurrent ? undefined : true}>
        <div className="fleet-photo">
          <div className="fleet-image-frame"><VehicleImage key={`${vehicle.name}-${photo.label}`} src={photo.src} alt={`${vehicle.name}, ${photo.label.toLowerCase()}`} className={photo.isDetail ? "fleet-photo-detail" : ""} loading={featured && !isCurrent ? "lazy" : "eager"} /></div>
          <div className="fleet-photo-options" aria-label={vehicle.photos.length > 1 ? "Vehicle photo views" : undefined}>{vehicle.photos.length > 1 && vehicle.photos.map((item, photoNumber) => <button key={item.label} type="button" className={photoNumber === (isCurrent ? photoIndex : 0) ? "active" : ""} aria-pressed={photoNumber === (isCurrent ? photoIndex : 0)} onClick={() => setPhotoIndex(photoNumber)}>{item.label}</button>)}</div>
        </div>
        <div className="fleet-details">
          <p className="ride-eyebrow">{vehicle.category} · {slideIndex + 1} / {vehicles.length}</p>
          <h3>{vehicle.name}</h3>
          <p>{vehicle.description}</p>
          <dl><div><dt>Model</dt><dd>{vehicle.model}</dd></div><div><dt>Passengers</dt><dd>{vehicle.seats}</dd></div><div><dt>Best for</dt><dd>{vehicle.bestFor}</dd></div></dl>
          {vehicle.isProposed && <p className="ride-disclaimer">Proposed listing; availability and details to be confirmed.</p>}
          <p className="fleet-price">{rate ? `Estimates from ${rate.price}` : "Contact us for pricing"}</p>
          <Link className="ride-button" to={getBookingUrl(vehicle.name)}>Book this ride</Link>
        </div>
      </article>
    );
  };

  return (
    <section className="ride-section">
      <div className="ride-container">
        <p className="ride-eyebrow">{featured ? "Explore the collection" : "The full collection"}</p>
        <div className="ride-section-heading">
          <div><h2>{featured ? "Find a ride for every journey." : "Meet the fleet, one ride at a time."}</h2><p>Explore the collection and select a vehicle that fits your plans.</p></div>
          {featured && <Link className="ride-text-link" to="/cars#vehicle-fleet">View the fleet →</Link>}
        </div>
        {!featured && <div className="ride-filters" aria-label="Filter vehicles">{filters.map(([value, label]) => <button key={value} type="button" className={filter === value ? "active" : ""} aria-pressed={filter === value} onClick={() => changeFilter(value)}>{label}</button>)}</div>}
        <div className="fleet-navigation" id={featured ? undefined : "vehicle-fleet"} aria-label="Vehicle navigation">
          <div className="fleet-navigation-label"><span>Explore the fleet</span><strong>{String(index + 1).padStart(2, "0")} <span>/ {String(vehicles.length).padStart(2, "0")}</span></strong><progress className="fleet-progress" value={index + 1} max={vehicles.length} aria-label="Vehicle position" /></div>
          <div className="fleet-navigation-arrows">
            <button type="button" onClick={() => go(-1)} disabled={!canGo(-1)} aria-label="Previous vehicle" aria-controls={cardId}>←</button>
            <button type="button" onClick={() => go(1)} disabled={!canGo(1)} aria-label="Next vehicle" aria-controls={cardId}>→</button>
          </div>
        </div>
        <div ref={viewportRef} className="fleet-viewport" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
          <div ref={trackRef} className="fleet-track">
            {index > 0 ? renderSlide(vehicles[index - 1], index - 1) : <div className="fleet-slide fleet-slide--empty" key="start" />}
            {renderSlide(vehicles[index], index)}
            {index < vehicles.length - 1 ? renderSlide(vehicles[index + 1], index + 1) : <div className="fleet-slide fleet-slide--empty" key="end" />}
          </div>
        </div>
        {vehicles.length > 1 && <p className="fleet-swipe-hint" aria-hidden="true"><span>←</span> Drag or swipe the car to browse <span>→</span></p>}
        <p className="ride-disclaimer">Prices are estimates and subject to confirmation. Passenger capacity and availability should be confirmed with our team.</p>
      </div>
    </section>
  );
};

export default Body;
