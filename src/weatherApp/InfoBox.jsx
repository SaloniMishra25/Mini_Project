import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const images = {
    rain: "https://images.unsplash.com/photo-1500673922987-e212871fec22",
    cloud: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63",
    sunny: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b",
    snow: "https://images.unsplash.com/photo-1608889175123-d2fce382f9f9",
    default: "https://images.unsplash.com/photo-1637443719654-04e839df3aa0",
  };

  // choose image dynamically
  let mood = info.weather.toLowerCase();
  let imgUrl =
    mood.includes("rain")
      ? images.rain
      : mood.includes("cloud")
      ? images.cloud
      : mood.includes("clear")
      ? images.sunny
      : mood.includes("snow")
      ? images.snow
      : images.default;

  return (
    <div className="InfoBox">
      <Card className="glassCard">
        <CardMedia component="img" height="180" image={imgUrl} alt="weather" />

        <CardContent>
          <Typography variant="h4" component="div">
            {info.city}
          </Typography>

          <Typography variant="body2" component="span">
            <p> Temperature: {info.temp}°C</p>
            <p>Humidity: {info.humidity}%</p>
            <p>Max Temp: {info.tempMax}°C</p>
            <p>Min Temp: {info.tempMin}°C</p>
            <p>
              Weather: <b>{info.weather}</b>
            </p>
            <p>
               Feels Like: <b>{info.feelsLike}°C</b>
            </p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
