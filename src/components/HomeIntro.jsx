import { useEffect, useState } from "react";
import car from "../images/hunter.png";

const WEATHER_ENDPOINT =
  "https://api.open-meteo.com/v1/forecast?latitude=6.5244&longitude=3.3792&hourly=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&forecast_days=2&timezone=Africa%2FLagos&timeformat=unixtime&wind_speed_unit=kmh";
const WEATHER_CACHE_KEY = "tee-rides-lagos-weather-open-meteo";
const WEATHER_CACHE_MAX_AGE = 3 * 60 * 60 * 1000;
let pendingWeatherRequest = null;

const weatherDescriptions = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Depositing rime fog",
  51: "Light drizzle",
  53: "Moderate drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Dense freezing drizzle",
  61: "Slight rain",
  63: "Moderate rain",
  65: "Heavy rain",
  66: "Light freezing rain",
  67: "Heavy freezing rain",
  71: "Slight snow",
  73: "Moderate snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Slight rain showers",
  81: "Moderate rain showers",
  82: "Violent rain showers",
  85: "Slight snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Thunderstorm with slight hail",
  99: "Thunderstorm with heavy hail",
};

const getLagosClock = (date) => ({
  time: new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date),
  date: new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date),
});

const getCachedForecast = () => {
  const cachedValue = window.localStorage.getItem(WEATHER_CACHE_KEY);
  if (!cachedValue) return null;

  const cached = JSON.parse(cachedValue);
  const isValid =
    Number.isFinite(cached?.savedAt) &&
    Array.isArray(cached?.payload?.hourly?.time);

  if (!isValid) {
    window.localStorage.removeItem(WEATHER_CACHE_KEY);
    throw new Error("The cached Lagos weather data is invalid.");
  }

  if (Date.now() - cached.savedAt >= WEATHER_CACHE_MAX_AGE) {
    window.localStorage.removeItem(WEATHER_CACHE_KEY);
    return null;
  }

  return cached.payload;
};

const getWeatherPayload = async () => {
  let payload;
  try {
    payload = getCachedForecast();
  } catch (cacheError) {
    console.error("Unable to read cached Lagos weather data.", cacheError);
  }
  if (payload) return payload;

  // Share an in-flight request between concurrent mounts to avoid duplicate API calls.
  if (!pendingWeatherRequest) {
    pendingWeatherRequest = (async () => {
      const response = await fetch(WEATHER_ENDPOINT);
      if (!response.ok) {
        throw new Error(`Weather service responded with ${response.status}.`);
      }

      const responsePayload = await response.json();
      try {
        window.localStorage.setItem(
          WEATHER_CACHE_KEY,
          JSON.stringify({ savedAt: Date.now(), payload: responsePayload }),
        );
      } catch (cacheError) {
        console.error("Unable to cache Lagos weather data.", cacheError);
      }
      return responsePayload;
    })().finally(() => {
      pendingWeatherRequest = null;
    });
  }

  return pendingWeatherRequest;
};

const getCurrentForecast = (payload) => {
  const hourly = payload?.hourly;
  if (!Array.isArray(hourly?.time) || hourly.time.length === 0) {
    throw new Error("The weather service returned no forecast for Lagos.");
  }

  const now = Date.now() / 1000;
  const forecastIndex = hourly.time.reduce((closestIndex, timestamp, index) => {
    const closestTime = hourly.time[closestIndex];
    return Math.abs(timestamp - now) < Math.abs(closestTime - now)
      ? index
      : closestIndex;
  }, 0);
  const forecastTime = new Date(hourly.time[forecastIndex] * 1000);
  const temperature = hourly.temperature_2m?.[forecastIndex];
  const humidity = hourly.relative_humidity_2m?.[forecastIndex];
  const windSpeed = hourly.wind_speed_10m?.[forecastIndex];
  const condition = weatherDescriptions[hourly.weather_code?.[forecastIndex]];

  if (
    !Number.isFinite(forecastTime.getTime()) ||
    !Number.isFinite(temperature) ||
    !Number.isFinite(humidity) ||
    !Number.isFinite(windSpeed) ||
    !condition
  ) {
    throw new Error("The weather service returned no usable forecast for Lagos.");
  }

  return {
    condition,
    temperature,
    humidity,
    windSpeed,
    forecastTime,
  };
};

const HomeIntro = ({ isOpening, onEnter, onBookNow }) => {
  const [now, setNow] = useState(() => new Date());
  const [weather, setWeather] = useState(null);
  const [weatherStatus, setWeatherStatus] = useState("loading");
  const [weatherRequest, setWeatherRequest] = useState(0);
  const localClock = getLagosClock(now);
  const forecastClock = weather && getLagosClock(weather.forecastTime);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && !isOpening) onEnter();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpening, onEnter]);

  useEffect(() => {
    const clockInterval = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(clockInterval);
  }, []);

  useEffect(() => {
    let isActive = true;
    const loadWeather = async () => {
      setWeatherStatus("loading");

      try {
        const payload = await getWeatherPayload();
        if (!isActive) return;
        setWeather(getCurrentForecast(payload));
        setWeatherStatus("ready");
      } catch (error) {
        if (!isActive) return;
        console.error("Unable to load current Lagos weather.", error);
        setWeather(null);
        setWeatherStatus("error");
      }
    };

    void loadWeather();
    return () => {
      isActive = false;
    };
  }, [weatherRequest]);

  const retryWeather = () => setWeatherRequest((request) => request + 1);

  return (
    <section
      className={`home-intro${isOpening ? " is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-intro-title"
      aria-busy={isOpening}
    >
      <div className="home-intro-perimeter" aria-hidden="true" />
      <svg
        className="home-intro-border-car"
        viewBox="0 0 46 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M3 16.8h3.4l2.3-6.1a3.1 3.1 0 0 1 2.9-2h12.1c1.2 0 2.2.5 3 1.4l3.1 3.5 4.7 1.2a2.8 2.8 0 0 1 2.1 2.7v1.7h-3.1a4 4 0 0 0-7.7 0h-9.2a4 4 0 0 0-7.7 0H3z"
          fill="currentColor"
        />
        <path
          d="m10.4 10.4-1.8 4.5h10.1v-4.9h-7.1c-.5 0-1 .2-1.2.4Zm10.2-.4v4.9h8.1l-2.9-3.2a2 2 0 0 0-1.5-.7z"
          fill="#20242b"
        />
        <circle cx="12.2" cy="19.1" r="2.5" fill="#20242b" />
        <circle cx="29.7" cy="19.1" r="2.5" fill="#20242b" />
        <circle cx="12.2" cy="19.1" r="1" fill="#f6f8fc" />
        <circle cx="29.7" cy="19.1" r="1" fill="#f6f8fc" />
      </svg>

      <div className="home-intro-brand">
        <img src="/tee-rides-logo.svg" alt="" width={48} height={48} />
        <span>
          <strong>Tee Rides</strong>
          <small>Premium mobility</small>
        </span>
      </div>

      <div className="home-intro-copy">
        <p className="home-intro-eyebrow">Private rides, made effortless</p>
        <h1 id="home-intro-title">
          Your next journey
          <span> starts here.</span>
        </h1>
        <p className="home-intro-description">
          Find your way around Lagos with a ride that fits the way you travel.
        </p>
        <div className="home-intro-actions">
          <button
            className="home-intro-cta"
            type="button"
            onClick={onBookNow}
            disabled={isOpening}
            autoFocus
          >
            Book now <span aria-hidden="true">→</span>
          </button>
          <button
            className="home-intro-skip"
            type="button"
            onClick={onEnter}
            disabled={isOpening}
          >
            Explore the site
          </button>
        </div>

        <div className="home-intro-info">
          <div className="home-intro-info-card">
            <p className="home-intro-info-label">Local time in Lagos</p>
            <p className="home-intro-clock">
              <time>{localClock.time}</time>
              <span>WAT</span>
            </p>
            <time className="home-intro-date">{localClock.date}</time>
          </div>

          <div
            className="home-intro-info-card home-intro-weather"
            aria-live="polite"
          >
            <p className="home-intro-info-label">Weather in Lagos</p>
            {weatherStatus === "loading" && (
              <p className="home-intro-weather-status">Loading forecast...</p>
            )}
            {weatherStatus === "ready" && weather && (
              <>
                <p className="home-intro-weather-condition">
                  <span className="home-intro-weather-dot" aria-hidden="true" />
                  <span>{weather.condition}</span>
                  <strong>{Math.round(weather.temperature)}°C</strong>
                </p>
                <p className="home-intro-weather-details">
                  {Math.round(weather.humidity)}% humidity
                  <span aria-hidden="true"> · </span>
                  {Math.round(weather.windSpeed)} km/h wind
                </p>
                <p className="home-intro-weather-time">
                  Forecast for {forecastClock.time} WAT · {forecastClock.date}
                </p>
              </>
            )}
            {weatherStatus === "error" && (
              <div className="home-intro-weather-error" role="alert">
                <span>Weather forecast is unavailable.</span>
                <button type="button" onClick={retryWeather}>
                  Try again
                </button>
              </div>
            )}
            <p className="home-intro-attribution">
              Data from{" "}
              <a
                href="https://open-meteo.com/"
                target="_blank"
                rel="noreferrer"
              >
                Open-Meteo
              </a>
              {" · "}
              <a
                href="https://open-meteo.com/en/terms"
                target="_blank"
                rel="noreferrer"
              >
                CC BY 4.0
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="home-intro-scene" aria-hidden="true">
        <div className="home-intro-halo" />
        <div className="home-intro-door-frame">
          <div className="home-intro-door">
            <div className="home-intro-door-wing home-intro-door-wing--left" />
            <div className="home-intro-door-wing home-intro-door-wing--right" />
          </div>
        </div>
        <div className="home-intro-road" />
        <img className="home-intro-car" src={car} alt="" />
        <p className="home-intro-location">Lagos, Nigeria</p>
      </div>

      <p className="home-intro-footer">
        YOUR RIDE <span aria-hidden="true">/</span> YOUR ROUTE{" "}
        <span aria-hidden="true">/</span> YOUR WAY
      </p>
    </section>
  );
};

export default HomeIntro;
