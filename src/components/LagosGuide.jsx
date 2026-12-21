import { Link } from "react-router-dom";
import Footer from "./Footer";
import skyline from "../images/lagos.jpg";
import forest from "../images/forest-conservation.png";
import gallery from "../images/art-gallery.png";
import museum from "../images/museum.png";
import dancing from "../images/dancing.png";
import vacations from "../images/vacations.png";
import resort from "../images/resort.png";

const places = [
  {
    name: "Lekki Conservation Centre",
    category: "Nature / Lekki",
    description: "Step away from the city rush and into a stretch of protected greenery. Follow the boardwalk through the forest, look out for wildlife and take in the treetops from the canopy walkway.",
    detail: "For nature walks and a change of pace. Check canopy access before visiting.",
    address: "Km 19, Lekki-Epe Expressway, Lekki, Lagos",
    image: forest,
  },
  {
    name: "Nike Art Gallery",
    category: "Art / Lekki",
    description: "Colour, texture and storytelling fill this celebrated gallery. Wander through Nigerian paintings, sculpture and textiles, and discover the imagination of artists from across the continent.",
    detail: "For art lovers, textiles and a leisurely afternoon.",
    address: "2 Nike Art Gallery Road, Lekki Phase 1, Lagos",
    image: gallery,
  },
  {
    name: "J. Randle Centre for Yoruba Culture and History",
    category: "Culture / Onikan",
    description: "Make space for the stories that shape a people. Exhibitions at this cultural centre offer an introduction to Yoruba history, creativity and traditions in the heart of Onikan.",
    detail: "For heritage, exhibitions and curious minds.",
    address: "Onikan Roundabout, Lagos Island, Lagos",
    image: museum,
  },
  {
    name: "Terra Kulture",
    category: "Food & theatre / Victoria Island",
    description: "A table, a performance, a little Lagos energy. This Victoria Island cultural venue brings Nigerian food and the performing arts together in one lively setting.",
    detail: "For Nigerian cuisine and theatre. Check the programme before visiting.",
    address: "Plot 1376, Tiamiyu Savage Street, Victoria Island, Lagos",
    image: dancing,
  },
  {
    name: "Kalakuta Museum",
    category: "Music & history / Ikeja",
    description: "Visit the former home of Afrobeat pioneer Fela Kuti, where personal objects and memorabilia tell the story of an artist whose music travelled far beyond Lagos.",
    detail: "For music history and an Ikeja culture stop.",
    address: "7 Gbemisola Street, Ikeja, Lagos",
    image: museum,
  },
  {
    name: "Lekki Arts and Crafts Market",
    category: "Shopping / Lekki",
    description: "Take your time among stalls of textiles, carvings, artwork and handmade finds. It is the kind of place where a conversation can lead you to the perfect souvenir.",
    detail: "For crafts, gifts and browsing local creativity.",
    address: "Oba Elegushi Street, Lekki Peninsula II, Lekki, Lagos",
    image: gallery,
  },
  {
    name: "Freedom Park",
    category: "Heritage & arts / Lagos Island",
    description: "Once the site of a colonial-era prison, this cultural park now makes room for reflection, performances and gatherings. Explore its heritage before settling into the creative atmosphere.",
    detail: "For history, open-air spaces and cultural events.",
    address: "1 Hospital Road, Lagos Island, Lagos",
    image: forest,
  },
  {
    name: "National Museum Lagos",
    category: "History / Onikan",
    description: "A rewarding stop for a closer look at Nigeria’s past, with collections spanning art, archaeology and cultural heritage. Pair it with a visit to nearby Onikan landmarks.",
    detail: "For museum visits and a deeper cultural perspective.",
    address: "King George V Road, Onikan, Lagos",
    image: museum,
  },
  {
    name: "New Afrika Shrine",
    category: "Music / Ikeja",
    description: "Feel the pulse of Afrobeat at a venue connected to Fela Kuti’s musical legacy. An evening here offers a taste of the sound and spirit that Lagos is known for.",
    detail: "For live music and nightlife. Check the event schedule before going.",
    address: "1 NERDC Road, Agidingbi, Ikeja, Lagos",
    image: dancing,
  },
  {
    name: "Ndubuisi Kanu Park",
    category: "Outdoors / Ikeja",
    description: "Find a little breathing room on the mainland. This green space in Alausa offers a relaxed setting for a stroll, a family outing or a pause between plans.",
    detail: "For a gentle walk and time outdoors.",
    address: "Mobolaji Johnson Avenue, Alausa, Ikeja, Lagos",
    image: forest,
  },
  {
    name: "Elegushi Royal Beach",
    category: "Beach / Lekki",
    description: "Come for the Atlantic breeze and stay for the social atmosphere. With food and entertainment nearby, this is a beach day with a distinctly Lagos rhythm.",
    detail: "For beachside gatherings. Confirm entry arrangements before visiting.",
    address: "By Road 3, Lekki Phase 1, Lekki, Lagos",
    image: vacations,
  },
  {
    name: "Tarkwa Bay Beach",
    category: "Beach / Lagos Harbour",
    description: "Leave the roads behind for a boat journey to this sheltered harbour beach. Pack for a relaxed day by the water and arrange your return journey in advance.",
    detail: "Boat access only; arrange a reputable operator and check conditions.",
    address: "Tarkwa Bay, Lagos Harbour, Lagos",
    image: vacations,
  },
  {
    name: "La Campagne Tropicana Beach Resort",
    category: "Coastal escape / Ibeju-Lekki",
    description: "Make a longer journey along the coast for a resort setting that brings beach, lagoon and greenery together. A lovely option when the itinerary calls for a slower day.",
    detail: "For a coastal day out. Confirm access, fees and travel time ahead.",
    address: "Ikegun, off Lekki-Epe Expressway, Ibeju-Lekki, Lagos",
    image: resort,
  },
  {
    name: "Badagry Heritage Museum",
    category: "Heritage / Badagry",
    description: "A journey west of central Lagos leads to a museum exploring Badagry’s history and its role in the transatlantic slave trade. Allow time for a thoughtful, unhurried visit.",
    detail: "For a historical day trip. Check opening arrangements before travelling.",
    address: "Old Residency, Marina Road, Badagry, Lagos State",
    image: museum,
  },
];

const stays = [
  { area: "Victoria Island", label: "DINING & BUSINESS", detail: "A lively Island base for dining, business and evenings out." },
  { area: "Ikoyi", label: "RELAXED ISLAND STAY", detail: "A residential setting for a more relaxed Island stay." },
  { area: "Lekki", label: "GALLERIES & DINING", detail: "A good starting point for galleries, dining and the peninsula." },
  { area: "Ikeja", label: "MUSIC & AIRPORT", detail: "A mainland base for music, local life and airport journeys." },
];

const shortlets = [
  {
    name: "14 Apartments",
    area: "Lagos",
    description: "Explore furnished apartments for short and medium stays through their Instagram page.",
    instagram: "https://www.instagram.com/14apartments/",
  },
  {
    name: "ReeShortlets and Apartments",
    area: "Lagos",
    description: "Explore short-let apartments in areas including Lekki and Victoria Island through their property listings.",
    listings: "https://nigeriapropertycentre.com/agents/reeshortlets-and-apartments-ltd-169668",
  },
];

const LagosGuide = () => (
  <>
    <div className="discover-page">
      <section className="ride-container discover-hero" aria-labelledby="discover-title">
        <div className="discover-hero-copy">
          <p className="ride-eyebrow">The Tee Rides city guide / Lagos, Nigeria</p>
          <h1 id="discover-title">Fall into step with <em>Lagos.</em></h1>
          <p>Where the lagoon meets the Atlantic, art fills the walls and music spills into the night. From the mainland to the islands, discover a city with a story on every corner.</p>
          <div className="discover-actions">
            <a className="ride-button discover-button" href="#lagos-places">Find your next stop <span aria-hidden="true">↓</span></a>
            <a className="discover-hero-link" href="#lagos-stays">Find a place to stay <span aria-hidden="true">↗</span></a>
          </div>
          <p className="discover-hero-note">Your invitation to experience Lagos, one memorable stop at a time.</p>
        </div>
        <div className="discover-hero-art">
          <span>One city, countless stories</span>
          <img src={skyline} alt="Illustration of the Lagos skyline" />
          <strong>Welcome to Lagos.</strong>
        </div>
      </section>

      <section className="ride-container discover-city-story" aria-labelledby="discover-city-title">
        <div>
          <p className="ride-eyebrow">The city, in its own rhythm</p>
          <h2 id="discover-city-title">Many places.<br /><em>One Lagos.</em></h2>
        </div>
        <div className="discover-city-copy">
          <p>Lagos is not a city to experience in just one way. Find creative energy in its galleries, history on Lagos Island, music on the mainland and an Atlantic breeze along the coast.</p>
          <p>Spend a morning with art, share a plate of jollof rice or suya, then let the evening lead you towards theatre or Afrobeat. Give yourself time: the best days leave room for the unexpected.</p>
          <div className="discover-city-tags"><span>Art & culture</span><span>Food & music</span><span>Coastal escapes</span></div>
        </div>
      </section>

      <section className="ride-container discover-places" id="lagos-places" aria-labelledby="discover-places-title">
        <div className="discover-heading">
          <div><p className="ride-eyebrow">The Lagos collection / {places.length} places</p><h2 id="discover-places-title">Find your kind<br /><em>of Lagos.</em></h2></div>
          <p>From gallery walls and forest trails to seaside afternoons and stories that deserve to be remembered, every stop reveals a different side of the city.</p>
        </div>
        <div className="discover-place-grid">
          {places.map((place) => (
            <article className="discover-place" key={place.name}>
              <div className="discover-place-art">
                <span>{place.category.split(" / ")[1]}</span>
                <img src={place.image} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="discover-place-content">
                <p className="discover-category">{place.category}</p>
                <h3>{place.name}</h3>
                <p className="discover-description">{place.description}</p>
                <p className="discover-place-detail"><strong>Good to know</strong>{place.detail}</p>
                <p className="discover-address"><strong>Location</strong>{place.address}</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name}, ${place.address}`)}`} target="_blank" rel="noopener noreferrer">Open in Google Maps <span aria-hidden="true">↗</span><span className="discover-sr-only">: {place.name} (opens in a new tab)</span></a>
              </div>
            </article>
          ))}
        </div>
        <p className="discover-note">Opening hours, entry fees, events and activities can change. Confirm with each venue before setting out. For beach and boat trips, check local conditions and safety arrangements.</p>
      </section>

      <section className="ride-container discover-itineraries" aria-labelledby="discover-itineraries-title">
        <div className="discover-heading">
          <div><p className="ride-eyebrow">A little inspiration</p><h2 id="discover-itineraries-title">Let the day <em>unfold.</em></h2></div>
          <p>Not sure where to begin? Choose a mood, group nearby stops and make the journey your own.</p>
        </div>
        <div className="discover-itinerary-grid">
          <article><span>THE ISLAND</span><h3>Art, heritage & a good meal</h3><p>Explore the stories of Onikan at the J. Randle Centre and National Museum, then head towards Victoria Island for food or a performance at Terra Kulture.</p></article>
          <article><span>LEKKI</span><h3>Creative finds & coastal air</h3><p>Begin with the colours of Nike Art Gallery, browse the crafts market, then make time for an afternoon by the water at Elegushi Beach.</p></article>
          <article><span>THE MAINLAND</span><h3>Green spaces & Afrobeat</h3><p>Take a breather at Ndubuisi Kanu Park, discover Fela Kuti’s story at Kalakuta Museum and check what is on at the New Afrika Shrine.</p></article>
        </div>
        <p className="discover-note">These are ideas, not fixed schedules. Allow for Lagos traffic and confirm opening times and event details.</p>
      </section>

      <section className="discover-stays-wrap" id="lagos-stays" aria-labelledby="discover-stays-title">
        <div className="ride-container">
          <div className="discover-heading">
            <div><p className="ride-eyebrow">Stay a little longer</p><h2 id="discover-stays-title">Find your Lagos base.</h2></div>
            <p>Every neighbourhood has its own rhythm. Explore Airbnb stays in an area that fits your plans, then check the listing details before you book.</p>
          </div>
          <div className="discover-stay-grid">
            {stays.map((stay) => (
              <article className="discover-stay" key={stay.area}>
                <span>{stay.label}</span>
                <h3>{stay.area}</h3>
                <p>{stay.detail}</p>
                <a href={`https://www.airbnb.com/s/${encodeURIComponent(`${stay.area}, Lagos, Nigeria`)}/homes`} target="_blank" rel="noopener noreferrer">Explore stays on Airbnb <span aria-hidden="true">↗</span><span className="discover-sr-only"> in {stay.area} (opens in a new tab)</span></a>
              </article>
            ))}
          </div>
          <div className="discover-shortlets" aria-labelledby="discover-shortlets-title">
            <div className="discover-heading">
              <div><p className="ride-eyebrow">Short-let inspiration</p><h3 id="discover-shortlets-title">Find a place that feels like yours.</h3></div>
              <p>Discover Lagos short-let providers and explore their profiles and property listings.</p>
            </div>
            <div className="discover-shortlet-grid">
              {shortlets.map((shortlet) => (
                <article className="discover-shortlet" key={shortlet.name}>
                  <span>{shortlet.area}</span>
                  <h4>{shortlet.name}</h4>
                  <p>{shortlet.description}</p>
                  <div className="discover-shortlet-links">
                    {shortlet.instagram && <a href={shortlet.instagram} target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span><span className="discover-sr-only">: {shortlet.name} (opens in a new tab)</span></a>}
                    {shortlet.listings && <a href={shortlet.listings} target="_blank" rel="noopener noreferrer">View property listings <span aria-hidden="true">↗</span><span className="discover-sr-only">: {shortlet.name} (opens in a new tab)</span></a>}
                    {shortlet.instagram && <span>Ask the provider about Airbnb availability</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="discover-note">Airbnb is a third-party service. Availability, prices, amenities and booking terms are set by the listing providers.</p>
          <p className="discover-note">Short-let providers are independent of Tee Rides. Verify listings and booking details directly, and use the booking platform’s payment system when booking through it.</p>
        </div>
      </section>

      <section className="ride-container discover-tips" aria-labelledby="discover-tips-title">
        <div><p className="ride-eyebrow">Travel thoughtfully</p><h2 id="discover-tips-title">A little planning goes a long way.</h2></div>
        <div className="discover-tip-grid">
          <article><span>ON THE ROAD</span><h3>Leave room for traffic</h3><p>Give yourself extra time between stops, especially for airport journeys and appointments.</p></article>
          <article><span>BETWEEN STOPS</span><h3>Group your stops</h3><p>Explore nearby places together to spend more time enjoying the city and less time on the road.</p></article>
          <article><span>BEFORE YOU GO</span><h3>Check before you go</h3><p>Confirm opening times and event schedules, and review accommodation details and location before booking.</p></article>
        </div>
      </section>

      <section className="ride-container discover-next" aria-labelledby="discover-next-title">
        <div><p className="ride-eyebrow">The journey is yours</p><h2 id="discover-next-title">Let’s get you there.</h2><p>Wherever Lagos takes you, plan a ride that fits your day.</p></div>
        <Link className="ride-button discover-button" to="/checkout">Plan your ride <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
    <Footer />
  </>
);

export default LagosGuide;
