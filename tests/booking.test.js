import test from "node:test";
import assert from "node:assert/strict";
import { bookingServices, bookingVehicles, getBookingSelection, getBookingUrl, getPassengerLimit } from "../src/components/bookingOptions.js";
import { getBookingRate } from "../src/components/vehicleRates.js";

test("vehicle links preselect aliases and retain the selected service", () => {
  const search = new URL(getBookingUrl("Toyota Prado 2025", "12 hours with Mopol"), "https://example.test").search;
  assert.deepEqual(getBookingSelection(search), { carType: "Toyota Prado", rentalType: "12 hours with Mopol" });
  assert.equal(getBookingRate("Toyota Prado 2025", "12 hours with Mopol").price, getBookingRate("Toyota Prado", "12 hours with Mopol").price);
});

test("pricing links retain each selected service and matching estimate for fleet aliases", () => {
  for (const [displayName, bookingName] of [["Lexus LX570", "Lexus LX 570"], ["Toyota Prado 2025", "Toyota Prado"], ["Mercedes-Benz C300", "Mercedes-Benz C300"]]) {
    for (const service of bookingServices) {
      const search = new URL(getBookingUrl(displayName, service), "https://example.test").search;
      const selection = getBookingSelection(search);
      assert.deepEqual(selection, { carType: bookingName, rentalType: service });
      assert.deepEqual(getBookingRate(selection.carType, selection.rentalType), getBookingRate(displayName, service));
    }
  }
});

test("each booking vehicle has an estimate for every service", () => {
  for (const vehicle of bookingVehicles) {
    for (const service of bookingServices) {
      assert.match(getBookingRate(vehicle, service)?.price ?? "", /₦[\d,]+/, `${vehicle}: ${service}`);
    }
  }
  assert.equal(getBookingRate("Toyota Hilux", "12 hours with Mopol").price, "₦220,000");
  assert.equal(getPassengerLimit("Toyota Hilux"), 4);
});

test("invalid booking selections are not preselected", () => {
  assert.deepEqual(getBookingSelection("?vehicle=Unknown&service=Unknown"), { carType: "", rentalType: "" });
});
