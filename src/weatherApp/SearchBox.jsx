import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  const [error, setError] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "d3d18d7627fdce80110f83e6292d418e";

  const getWeatherInfo = async () => {
    try {
      setLoading(true);
      setError("");

      let res = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      let jsonResponse = await res.json();

      if (jsonResponse.cod !== 200) {
        setError("City not found. Please enter a valid city.");
        return null;
      }

      let result = {
        city: jsonResponse.name,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

      return result;
    } catch (e) {
      console.log(e);
      setError("Something went wrong.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let newInfo = await getWeatherInfo();

    if (newInfo) {
      updateInfo(newInfo);
    }

    setCity("");
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          value={city}
          variant="outlined"
          label="City Name"
          onChange={(e) => setCity(e.target.value)}
          required
        />
        <br />
        <br />

        <Button variant="contained" type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </Button>

        {error && <p className="errorMsg">{error}</p>}
      </form>
    </div>
  );
}
