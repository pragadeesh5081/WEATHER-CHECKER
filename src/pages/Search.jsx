import { useState, useEffect } from 'react'
import WeatherCard from '../components/WeatherCard.jsx'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

function Search({ title = 'Search Weather', defaultCity = '' }) {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Gets the weather of one city from OpenWeather
  async function getWeather(cityName) {
    setLoading(true)
    setError('')
    setWeather(null)

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
      const response = await fetch(url)

      if (response.status === 404) {
        setError('City not found. Check the spelling.')
      } else if (response.status === 401) {
        setError('API key is wrong or not active yet.')
      } else if (!response.ok) {
        setError('Weather service error. Try again later.')
      } else {
        const data = await response.json()
        setWeather(data)
      }
    } catch {
      setError('Could not connect. Check your internet.')
    }

    setLoading(false)
  }

  // Runs when the page opens
  useEffect(() => {
    if (defaultCity) {
      getWeather(defaultCity)
    }
  }, [])

  // Runs when the Search button is clicked or Enter is pressed
  function handleSubmit(event) {
    event.preventDefault() // stops the page from reloading
    if (city.trim()) {
      getWeather(city.trim())
    }
  }

  return (
    <section>
      <h1>{title}</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={city}
          onChange={(event) => setCity(event.target.value)}
          placeholder="Enter city name"
          aria-label="City name"
        />
        <button disabled={loading}>Search</button>
      </form>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {weather && <WeatherCard weather={weather} />}
    </section>
  )
}

export default Search
