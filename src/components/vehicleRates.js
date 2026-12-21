const makeVehicleRates = ([
  airportWithoutMopol,
  airportWithMopol,
  twelveHoursWithoutMopol,
  twelveHoursWithMopol,
  twentyFourHoursWithoutMopol,
  twentyFourHoursWithMopol,
  interStateDropOff,
  interStateReturn,
]) => [
  ["Airport · without Mopol", `₦${airportWithoutMopol}`],
  ["Airport · with Mopol", `₦${airportWithMopol}`],
  ["12 hours · without Mopol", `₦${twelveHoursWithoutMopol}`],
  ["12 hours · with Mopol", `₦${twelveHoursWithMopol}`],
  ["24 hours · without Mopol", `₦${twentyFourHoursWithoutMopol}`],
  ["24 hours · with Mopol", `₦${twentyFourHoursWithMopol}`],
  ["Inter-state drop-off", `₦${interStateDropOff} and above`],
  ["Inter-state return trip", `₦${interStateReturn} and above`],
];

const vehicleRateAmounts = {
  "Range Rover Velar": [250_000, 300_000, 400_000, 450_000, 650_000, 700_000, 800_000, 1_300_000],
  "Lexus GX 460": [150_000, 170_000, 170_000, 200_000, 300_000, 320_000, 500_000, 800_000],
  "Toyota Hilux": [100_000, 130_000, 200_000, 220_000, 300_000, 350_000, 450_000, 700_000],
  "Mercedes-Benz GLE": [180_000, 220_000, 400_000, 450_000, 500_000, 550_000, 650_000, 1_000_000],
  "Lexus ES 350": [80_000, 100_000, 100_000, 125_000, 130_000, 160_000, 300_000, 450_000],
  "Toyota Prado": [130_000, 150_000, 170_000, 200_000, 300_000, 320_000, 500_000, 800_000],
  "Toyota Land Cruiser": [200_000, 250_000, 350_000, 400_000, 400_000, 450_000, 650_000, 1_050_000],
  "Mercedes-Benz Viano": [250_000, 300_000, 550_000, 600_000, 700_000, 750_000, 850_000, 1_350_000],
  "Mercedes-Benz AMG G63": [400_000, 500_000, 900_000, 1_000_000, 1_100_000, 1_200_000, 1_400_000, 2_200_000],
  "Toyota Camry": [80_000, 110_000, 120_000, 150_000, 190_000, 220_000, 300_000, 500_000],
  "Mercedes-Benz C300": [100_000, 140_000, 160_000, 200_000, 250_000, 290_000, 400_000, 650_000],
  "Mercedes-Benz S63": [220_000, 280_000, 350_000, 420_000, 600_000, 700_000, 800_000, 1_300_000],
  "Toyota Granvia": [180_000, 230_000, 300_000, 350_000, 500_000, 560_000, 650_000, 1_050_000],
  Bentley: [450_000, 550_000, 700_000, 850_000, 1_200_000, 1_400_000, 1_600_000, 2_600_000],
  "Lexus LX 570": [220_000, 280_000, 330_000, 400_000, 550_000, 650_000, 750_000, 1_200_000],
  Dodge: [140_000, 180_000, 230_000, 280_000, 380_000, 450_000, 500_000, 800_000],
  "Toyota Hiace": [160_000, 210_000, 280_000, 350_000, 450_000, 520_000, 600_000, 950_000],
  "Toyota Highlander": [130_000, 170_000, 210_000, 260_000, 350_000, 410_000, 450_000, 720_000],
  "Mercedes-Benz Sprinter": [250_000, 320_000, 400_000, 480_000, 650_000, 750_000, 850_000, 1_350_000],
  "Toyota Venza": [130_000, 170_000, 220_000, 270_000, 360_000, 430_000, 480_000, 760_000],
  Acura: [150_000, 200_000, 240_000, 300_000, 400_000, 480_000, 550_000, 900_000],
  "Chevrolet Camaro": [280_000, 350_000, 450_000, 550_000, 750_000, 900_000, 1_000_000, 1_600_000],
  "Porsche Cayenne": [350_000, 430_000, 550_000, 670_000, 900_000, 1_050_000, 1_200_000, 1_900_000],
  "Lexus GX 550": [350_000, 430_000, 520_000, 650_000, 850_000, 1_000_000, 1_100_000, 1_800_000],
  "Mercedes-Benz E-Class": [180_000, 230_000, 300_000, 360_000, 500_000, 580_000, 650_000, 1_050_000],
  "Changan CS15": [80_000, 105_000, 130_000, 155_000, 220_000, 260_000, 300_000, 480_000],
  "Changan CS35 Plus": [100_000, 130_000, 160_000, 195_000, 270_000, 320_000, 360_000, 580_000],
  "Changan CS55 Plus": [130_000, 165_000, 200_000, 250_000, 330_000, 400_000, 450_000, 720_000],
  "Changan Eado Plus": [90_000, 120_000, 145_000, 175_000, 240_000, 290_000, 330_000, 520_000],
  "Maxus T60 Max": [170_000, 220_000, 280_000, 340_000, 450_000, 540_000, 600_000, 980_000],
};

const vehicleRates = Object.fromEntries(
  Object.entries(vehicleRateAmounts).map(([vehicle, amounts]) => [
    vehicle,
    makeVehicleRates(amounts),
  ]),
);

vehicleRates["Hilux escort service"] = [
  ["Airport pickup & drop-off · with Mopol", "₦240k"],
  ["12 hours · with Mopol", "₦250k"],
  ["24 hours · with Mopol", "₦350k"],
  ["Inter-state drop-off", "₦260k and above"],
  ["Inter-state return trip", "₦380k and above"],
];

const vehicleRateAliases = {
  "Lexus LX570": "Lexus LX 570",
  "Toyota Prado 2025": "Toyota Prado",
};

const getRatesForService = (options, service) => {
  if (!service) return options;

  const serviceLower = service.toLowerCase();
  const period = serviceLower.startsWith("airport")
    ? "airport"
    : serviceLower.startsWith("12 hours")
      ? "12 hours"
      : serviceLower.startsWith("24 hours")
        ? "24 hours"
        : "inter-state";
  const wantsWithoutMopol = serviceLower.includes("without mopol");
  const wantsWithMopol =
    serviceLower.includes("with mopol") && !wantsWithoutMopol;

  return options.filter(([label]) => {
    const labelLower = label.toLowerCase();
    const matchesPeriod = labelLower.includes(period);
    const hasMopolRate = labelLower.includes("mopol");
    const matchesMopol =
      !hasMopolRate ||
      (wantsWithoutMopol && labelLower.includes("without mopol")) ||
      (wantsWithMopol &&
        labelLower.includes("with mopol") &&
        !labelLower.includes("without mopol"));

    return matchesPeriod && matchesMopol;
  });
};

export const formatNairaRate = (price) => {
  const match = price.match(/([\d.]+)\s*([km])?/i);
  if (!match) return price;

  const multiplier =
    match[2]?.toLowerCase() === "m"
      ? 1_000_000
      : match[2]?.toLowerCase() === "k"
        ? 1_000
        : 1;
  const amount = Number(match[1]) * multiplier;
  const formattedAmount = new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 0,
  }).format(amount);

  return `${/above/i.test(price) ? "From " : ""}₦${formattedAmount}`;
};

const getVehicleRates = (vehicle) =>
  vehicleRates[vehicleRateAliases[vehicle] ?? vehicle] ?? [];

export const getBookingRate = (vehicle, service) => {
  if (!vehicle || !service) return null;

  const matchingRates = getRatesForService(getVehicleRates(vehicle), service);
  if (matchingRates.length === 0) return null;

  const [label, price] = matchingRates[0];
  return {
    label,
    price: formatNairaRate(price),
  };
};

export const getStartingBookingRate = (vehicle) => {
  const [label, price] = getVehicleRates(vehicle)[0] ?? [];
  if (!label || !price) return null;

  return {
    label,
    price: formatNairaRate(price),
  };
};

export { getRatesForService, vehicleRates };
