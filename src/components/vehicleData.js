import benzcle from "../images/benzcle.jpg";
import hiace from "../images/hiace.jpg";
import benzs63 from "../images/benz s63.jpg";
import granvia from "../images/granvia.JPG";
import prado25 from "../images/prado25.jpg";
import lexusgx from "../images/lexusgx (2).jpg";
import bentley from "../images/Bentley.jpg";
import dodge from "../images/Dodge.jpg";
import lexusFront from "../images/lexus.jpg";
import camry from "../images/camry.webp";
import acura from "../images/acuracar.webp";
import changanCs15 from "../images/cs15.png";
import changanCs35 from "../images/cs35 plus.png";
import changanCs55 from "../images/cs55 plus.png";
import changanEado from "../images/eado plus.png";
import chevroletCamaro from "../images/camaro-fleet.jpg";
import lexusEs from "../images/lexus es.jpg";
import lexusGx460 from "../images/gx-460-fleet.jpg";
import lexusGx550 from "../images/gx-550-fleet.webp";
import maxusT60 from "../images/t60 max.png";
import highlander from "../images/highlander.jpg";
import mercedesEClass from "../images/e-class-fleet.jpg";
import mercedesGle from "../images/benzgle.jpg";
import mercedesG63 from "../images/gwagon.jpg";
import mercedesSprinter from "../images/sprinterr.jpg";
import porscheCayenne from "../images/cayenne-fleet.webp";
import rangeRoverVelar from "../images/velar.jpg";
import toyotaHilux from "../images/hilux.webp";
import venza from "../images/venza.webp";
import viano from "../images/viano.jpg";
import toyotaLandCruiser from "../images/toyolandcruise.jpg";

const singlePhotoViews = (image) =>
  image
    ? [
        { src: image, label: "Full photo" },
        { src: image, label: "Zoomed photo", isDetail: true },
      ]
    : [{ src: null, label: "Photo unavailable" }];

const withProposedDetails = (vehicle) => ({
  ...vehicle,
  isProposed: true,
  photos: singlePhotoViews(vehicle.image),
});

export const fleetVehicles = [
  {
    name: "Mercedes-Benz C300",
    category: "Executive sedan",
    model: "C300",
    seats: "5 passengers",
    bestFor: "City trips & meetings",
    filters: ["sedan"],
    image: benzcle,
    photos: singlePhotoViews(benzcle),
    description:
      "A polished, comfortable choice for city travel, meetings, and airport transfers.",
  },
  {
    name: "Mercedes-Benz S63",
    category: "Luxury sedan",
    model: "S63 AMG",
    seats: "5 passengers",
    bestFor: "Executive arrivals",
    filters: ["sedan", "premium"],
    image: benzs63,
    photos: singlePhotoViews(benzs63),
    description:
      "Make an impression with a refined ride for special occasions and executive trips.",
  },
  {
    name: "Toyota Granvia",
    category: "Premium van",
    model: "Granvia",
    seats: "Up to 8*",
    bestFor: "Family & group trips",
    filters: ["group", "premium"],
    image: granvia,
    photos: singlePhotoViews(granvia),
    description:
      "A comfortable option for group journeys, airport pickups, and family travel.",
  },
  {
    name: "Bentley",
    category: "Luxury ride",
    model: "Model on request",
    seats: "Confirm with us",
    bestFor: "Special occasions",
    filters: ["premium"],
    image: bentley,
    photos: singlePhotoViews(bentley),
    description:
      "A standout choice for special moments, celebrations, and premium arrivals.",
  },
  {
    name: "Lexus LX570",
    category: "Luxury SUV",
    model: "LX 570",
    seats: "Up to 7*",
    bestFor: "Business & longer trips",
    filters: ["suv", "premium"],
    image: lexusgx,
    photos: [
      { src: lexusFront, label: "Front view" },
      { src: lexusgx, label: "Rear view" },
    ],
    description:
      "Spacious comfort for business travel, longer drives, and everyday exploring.",
  },
  {
    name: "Toyota Prado 2025",
    category: "Premium SUV",
    model: "Prado 2025",
    seats: "Up to 7*",
    bestFor: "City & road trips",
    filters: ["suv", "premium"],
    image: prado25,
    photos: singlePhotoViews(prado25),
    description:
      "A versatile SUV for airport transfers, days around Lagos and road trips beyond the city.",
  },
  {
    name: "Dodge",
    category: "Premium ride",
    model: "Model on request",
    seats: "Confirm with us",
    bestFor: "Events & premium arrivals",
    filters: ["premium"],
    image: dodge,
    photos: singlePhotoViews(dodge),
    description:
      "Bring extra character to your next event or premium Lagos journey.",
  },
  {
    name: "Toyota Hiace",
    category: "Group travel",
    model: "Hiace",
    seats: "Confirm group setup",
    bestFor: "Group transfers",
    filters: ["group"],
    image: hiace,
    photos: singlePhotoViews(hiace),
    description:
      "A practical choice for group transfers, team travel, and shared trips.",
  },
  ...[
    {
      name: "Range Rover Velar",
      category: "Luxury SUV",
      model: "Velar",
      seats: "Confirm with team",
      bestFor: "Airport transfers & business trips",
      filters: ["suv", "premium"],
      image: rangeRoverVelar,
      description:
        "A refined luxury SUV for airport arrivals, business days and occasions that deserve a memorable entrance.",
    },
    {
      name: "Lexus GX 460",
      category: "Premium SUV",
      model: "GX 460",
      seats: "Confirm with team",
      bestFor: "Executive trips & road travel",
      filters: ["suv", "premium"],
      image: lexusGx460,
      description:
        "A premium SUV suited to airport transfers and business trips, with the versatility for a longer journey.",
    },
    {
      name: "Lexus ES 350",
      category: "Executive sedan",
      model: "ES 350",
      seats: "Confirm with team",
      bestFor: "City travel & meetings",
      filters: ["sedan"],
      image: lexusEs,
      description:
        "A polished executive sedan for moving between meetings or enjoying an unhurried day in the city.",
    },
    {
      name: "Toyota Hilux",
      category: "Utility pickup",
      model: "Hilux",
      seats: "Confirm with team",
      bestFor: "Work trips & utility travel",
      filters: ["pickup"],
      image: toyotaHilux,
      description:
        "A practical pickup for work-related trips and journeys where extra utility matters.",
    },
    {
      name: "Mercedes-Benz GLE",
      category: "Executive SUV",
      model: "GLE",
      seats: "Confirm with team",
      bestFor: "Business & premium trips",
      filters: ["suv", "premium"],
      image: mercedesGle,
      description:
        "An executive SUV for business travel, city plans and celebrations that call for a polished arrival.",
    },
    {
      name: "Toyota Camry",
      category: "Executive sedan",
      model: "Camry",
      seats: "Confirm with team",
      bestFor: "City trips & airport transfers",
      filters: ["sedan"],
      image: camry,
      description:
        "A practical sedan choice for everyday city travel and airport journeys.",
    },
    {
      name: "Toyota Land Cruiser",
      category: "Full-size SUV",
      model: "Land Cruiser",
      seats: "Confirm with team",
      bestFor: "Longer journeys & events",
      filters: ["suv", "premium"],
      image: toyotaLandCruiser,
      description:
        "A full-size SUV for road trips, longer bookings and occasions that call for a substantial ride.",
    },
    {
      name: "Mercedes-Benz Viano",
      category: "Premium van",
      model: "Viano",
      seats: "Confirm with team",
      bestFor: "Family & group journeys",
      filters: ["group", "premium"],
      image: viano,
      description:
        "A premium people-carrier for family and group journeys, from airport transfers to days out together.",
    },
    {
      name: "Toyota Highlander",
      category: "Family SUV",
      model: "Highlander",
      seats: "Confirm with team",
      bestFor: "Family travel & city trips",
      filters: ["suv"],
      image: highlander,
      description:
        "A family-focused SUV option for city travel, errands, and weekend journeys.",
    },
    {
      name: "Mercedes-Benz AMG G63",
      category: "Performance SUV",
      model: "AMG G63",
      seats: "Confirm with team",
      bestFor: "Premium arrivals & events",
      filters: ["suv", "premium"],
      image: mercedesG63,
      description:
        "A distinctive performance SUV for premium arrivals and special occasions around the city.",
    },
    {
      name: "Mercedes-Benz Sprinter",
      category: "Group van",
      model: "Sprinter",
      seats: "Confirm with team",
      bestFor: "Group transfers & team travel",
      filters: ["group"],
      image: mercedesSprinter,
      description:
        "A spacious van option for group transfers, team outings, and shared journeys.",
    },
    {
      name: "Toyota Venza",
      category: "Premium SUV",
      model: "Venza",
      seats: "Confirm with team",
      bestFor: "City travel & airport trips",
      filters: ["suv"],
      image: venza,
      description:
        "A comfortable crossover option for city bookings and airport journeys.",
    },
    {
      name: "Acura",
      category: "Premium vehicle",
      model: "Model on request",
      seats: "Confirm with team",
      bestFor: "Executive trips & city travel",
      filters: ["premium"],
      image: acura,
      description:
        "An Acura option for executive travel; confirm the exact model and configuration.",
    },
    {
      name: "Chevrolet Camaro",
      category: "Performance coupe",
      model: "Camaro",
      seats: "Confirm with team",
      bestFor: "Events & special occasions",
      filters: ["premium"],
      image: chevroletCamaro,
      description:
        "A distinctive coupe option for special events and memorable city arrivals.",
    },
    {
      name: "Porsche Cayenne",
      category: "Luxury SUV",
      model: "Cayenne",
      seats: "Confirm with team",
      bestFor: "Premium trips & events",
      filters: ["suv", "premium"],
      image: porscheCayenne,
      description:
        "A premium SUV option for executive journeys and special occasions.",
    },
    {
      name: "Lexus GX 550",
      category: "Luxury SUV",
      model: "GX 550",
      seats: "Confirm with team",
      bestFor: "Business & longer journeys",
      filters: ["suv", "premium"],
      image: lexusGx550,
      description:
        "A modern luxury SUV option for business travel and longer journeys.",
    },
    {
      name: "Mercedes-Benz E-Class",
      category: "Executive sedan",
      model: "E-Class",
      seats: "Confirm with team",
      bestFor: "Meetings & executive travel",
      filters: ["sedan", "premium"],
      image: mercedesEClass,
      description:
        "An executive sedan option for meetings, airport transfers, and city travel.",
    },
    {
      name: "Changan CS15",
      category: "Compact SUV",
      model: "CS15",
      seats: "Confirm with team",
      bestFor: "City trips & errands",
      filters: ["suv"],
      image: changanCs15,
      description:
        "A compact SUV option for everyday city trips and local errands.",
    },
    {
      name: "Changan CS35 Plus",
      category: "Compact SUV",
      model: "CS35 Plus",
      seats: "Confirm with team",
      bestFor: "City travel & weekend trips",
      filters: ["suv"],
      image: changanCs35,
      description:
        "A compact crossover option for city travel and weekend journeys.",
    },
    {
      name: "Changan CS55 Plus",
      category: "Premium SUV",
      model: "CS55 Plus",
      seats: "Confirm with team",
      bestFor: "Family & city travel",
      filters: ["suv"],
      image: changanCs55,
      description:
        "A modern SUV option for family travel and comfortable city bookings.",
    },
    {
      name: "Changan Eado Plus",
      category: "Executive sedan",
      model: "Eado Plus",
      seats: "Confirm with team",
      bestFor: "City trips & meetings",
      filters: ["sedan"],
      image: changanEado,
      description:
        "A sedan option for city travel, business appointments, and everyday journeys.",
    },
    {
      name: "Maxus T60 Max",
      category: "Utility pickup",
      model: "T60 Max",
      seats: "Confirm with team",
      bestFor: "Work trips & utility travel",
      filters: ["pickup"],
      image: maxusT60,
      description:
        "A pickup option for work travel and trips requiring a more versatile vehicle.",
    },
  ].map(withProposedDetails),
];
