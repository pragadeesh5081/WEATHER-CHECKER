function WeatherCard({ weather }) {
  const icon = weather.weather[0].icon

  return (
    <div className="card">
      <h2>{weather.name}</h2>
      <img src={`https://openweathermap.org/img/wn/${icon}@2x.png`} alt="Weather icon" />
      <p className="temperature">{Math.round(weather.main.temp)}°C</p>
      <p className="condition">{weather.weather[0].description}</p>
      <div className="details">
        <p>Humidity<br /><strong>{weather.main.humidity}%</strong></p>
        <p>Wind speed<br /><strong>{weather.wind.speed} m/s</strong></p>
      </div>
    </div>
  )
}

export default WeatherCard
