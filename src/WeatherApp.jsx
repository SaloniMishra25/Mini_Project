import SearchBox from "./weatherApp/SearchBox";
import InfoBox from "./weatherApp/InfoBox";
import { useState } from "react";
import "./WeatherApp.css";

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(null);
  const [bgImage, setBgImage] = useState("");

  const updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);

    // Change background based on weather
    const mood = newInfo.weather.toLowerCase();

    if (mood.includes("rain")) setBgImage("rain");
    else if (mood.includes("cloud")) setBgImage("cloud");
    else if (mood.includes("clear")) setBgImage("sunny");
    else if (mood.includes("snow")) setBgImage("snow");
    else setBgImage("default");
  };

  return (
    <div className={`appContainer ${bgImage}`}>
      <h1 className="mainHeading">Weather App by Saloni</h1>

      <SearchBox updateInfo={updateInfo} />

      {weatherInfo && <InfoBox info={weatherInfo} />}
    </div>
  );
}
