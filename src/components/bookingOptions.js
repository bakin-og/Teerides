export const bookingVehicles = [
  "Range Rover Velar",
  "Lexus GX 460",
  "Lexus ES 350",
  "Lexus LX 570",
  "Toyota Hilux",
  "Mercedes-Benz GLE",
  "Mercedes-Benz C300",
  "Mercedes-Benz S63",
  "Toyota Camry",
  "Toyota Prado",
  "Toyota Land Cruiser",
  "Mercedes-Benz Viano",
  "Toyota Hiace",
  "Toyota Granvia",
  "Toyota Highlander",
  "Mercedes-Benz AMG G63",
  "Mercedes-Benz Sprinter",
  "Toyota Venza",
  "Bentley",
  "Dodge",
  "Acura",
  "Chevrolet Camaro",
  "Porsche Cayenne",
  "Lexus GX 550",
  "Mercedes-Benz E-Class",
  "Changan CS15",
  "Changan CS35 Plus",
  "Changan CS55 Plus",
  "Changan Eado Plus",
  "Maxus T60 Max",
];

export const bookingServices = [
  "12 hours with Mopol",
  "12 hours without Mopol",
  "24 hours with Mopol",
  "24 hours without Mopol",
  "Airport pickup with Mopol",
  "Airport pickup without Mopol",
  "Inter-state travel",
];

const passengerLimits = {
  "Range Rover Velar": 4,
  "Lexus GX 460": 6,
  "Lexus ES 350": 4,
  "Lexus LX 570": 7,
  "Toyota Hilux": 4,
  "Mercedes-Benz GLE": 4,
  "Mercedes-Benz C300": 5,
  "Mercedes-Benz S63": 5,
  "Toyota Camry": 4,
  "Toyota Prado": 7,
  "Toyota Land Cruiser": 7,
  "Mercedes-Benz Viano": 7,
  "Toyota Hiace": 14,
  "Toyota Granvia": 8,
  "Toyota Highlander": 6,
  "Mercedes-Benz AMG G63": 4,
  "Mercedes-Benz Sprinter": 14,
  "Toyota Venza": 4,
  Bentley: 4,
  Dodge: 4,
};

export const getPassengerLimit = (vehicle) => passengerLimits[vehicle] ?? null;

const bookingVehicleAliases = {
  "Lexus LX570": "Lexus LX 570",
  "Toyota Prado 2025": "Toyota Prado",
};

export const getBookingUrl = (vehicle, service) => {
  const params = new URLSearchParams();

  if (vehicle) params.set("vehicle", vehicle);
  if (service) params.set("service", service);

  return `/checkout?${params.toString()}`;
};

export const getBookingSelection = (search) => {
  const params = new URLSearchParams(search);
  const vehicle = params.get("vehicle");
  const service = params.get("service");
  const selectedVehicle = bookingVehicleAliases[vehicle] ?? vehicle;

  return {
    carType: bookingVehicles.includes(selectedVehicle) ? selectedVehicle : "",
    rentalType: bookingServices.includes(service) ? service : "",
  };
};
