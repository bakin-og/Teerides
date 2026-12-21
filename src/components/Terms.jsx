import React from "react";
import Footer from "./Footer";

const Terms = () => {
  return (
    <>
      <div className="ride-container ride-section terms-content">
        <h1 className="text-center premium">Terms and Conditions</h1>
        <p>
          Welcome to Tee Rides! These terms and conditions outline the
          rules and regulations for the use of our car rental services. By
          accessing or using our services, you agree to comply with and be bound
          by these terms. If you do not agree with any part of these terms,
          please do not use our services.
        </p>
        <h3 className="premium">1. Rental requirements</h3>
        <p>To rent a vehicle from Tee Rides, you must provide :</p>
        <ul>
          <li>Your Full Name.</li>
          <li>Your Phone Number.</li>
        </ul>
        <h3 className="premium">2. Vehicle Condition</h3>
        <p>
          All vehicles rented from Tee Rides are regularly maintained and
          inspected to ensure safety and reliability. You are responsible for
          returning the vehicle in the same condition as when it was rented,
          excluding normal wear and tear.
        </p>
        <h3 className="premium">3. Rental Period</h3>
        <p>
          The rental period begins when you take possession of the vehicle and
          ends when you return it to the designated location. Late returns may
          incur additional charges.
        </p>
        <h3 className="premium">4. Prohibited Uses</h3>
        <p>
          You agree not to use the rented vehicle for any illegal activities,
          off-road driving, towing, or transporting hazardous materials.
        </p>
        <h3 className="premium">5. Payment and Fees</h3>
        <p>
          Rental fees must be paid in full at the time of booking or pickup.
          Additional fees may apply for late returns, damages, or violations of
          these terms.
        </p>
        <h3 className="premium">6. Cancellation Policy</h3>
        <p>
          Cancellations with less than 72 hours’ notice: Bookings canceled
          within this period will not be refunded. <br /> Cancellations with
          more than 72 hours’ notice: 50% of the booking price will be
          forfeited. The remaining 50% can be refunded (processed within 24
          hours of the request) or converted into booking credit for future use.{" "}
          <br />
          Peak Period Bookings (December) Due to high demand during the festive
          season, all December bookings are non-cancellable and non-refundable.
          Please ensure you are certain of your travel dates before finalizing
          your booking. Faulty Vehicle Refunds Refunds are permissible if a
          vehicle is found to be faulty.
        </p>
        <h3 className="premium">7. Liability</h3>
        <p>
          You are responsible for any damages or losses incurred during the
          rental period, including but not limited to accidents, theft, or
          vandalism. Please report any incidents to Tee Rides immediately.
        </p>
        <p>
          By using Tee Rides' services, you acknowledge that you have read,
          understood, and agreed to these terms and conditions.
        </p>
      </div>
      <Footer />
    </>
  );
};

export default Terms;
