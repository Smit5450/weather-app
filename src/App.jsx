import {useEffect, useState} from "react"
import './App.css'
import SearchBar from "./components/SearchBar"
import WeatherCard from "./components/WeatherCard"

function App() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [darkMode, setDarkMode] =
      useState(() => {

        const savedTheme =
            localStorage.getItem("darkMode")

        return savedTheme === "true"
      })

  useEffect(() => {
    localStorage.setItem(
        "darkMode",
        darkMode
    )
  }, [darkMode])

  const weatherCondition =
      weather?.weather?.[0]?.main

  let backgroundClass = ""

  switch (weatherCondition) {

    case "Clear":
      backgroundClass =
          "from-orange-400 to-yellow-300"
      break

    case "Clouds":
      backgroundClass =
          "from-gray-500 to-slate-700"
      break

    case "Rain":
      backgroundClass =
          "from-blue-900 to-gray-700"
      break

    case "Snow":
      backgroundClass =
          "from-slate-200 to-blue-100"
      break

    case "Thunderstorm":
      backgroundClass =
          "from-gray-900 to-slate-800"
      break

    default:
      backgroundClass =
          "from-slate-900 to-slate-700"
  }

  const [recentSearches, setRecentSearches] =
      useState(() => {

        const savedSearches =
            localStorage.getItem("recentSearches")

        return savedSearches
            ? JSON.parse(savedSearches)
            : []
      })

  async function fetchWeather(city) {
    try {
      setLoading(true)
      const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_WEATHER_API_KEY}&units=metric`
      )
      const data = await response.json()

      if (data.cod === "404") {
        setError("City not found ❌")
        setWeather(null)
        return
      }

      setWeather(data)

      const updatedSearches = [

        city,

        ...recentSearches.filter(
            item =>
                item.toLowerCase() !==
                city.toLowerCase()
        )

      ].slice(0, 5)

      setRecentSearches(updatedSearches)

      localStorage.setItem(
          "recentSearches",
          JSON.stringify(updatedSearches)
      )
      setError("")
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  return (

      <div
          className={`
            min-h-screen
            bg-linear-to-br
            ${backgroundClass}
            ${darkMode ? "text-white" : "text-black"}
            px-5
            py-10
            transition-all
            duration-300
            `}
      >

        <div
            className="
                    max-w-3xl
                    mx-auto
                "
        >

          <div className="flex justify-end mb-5">

            <button

                onClick={() =>
                    setDarkMode(!darkMode)
                }

                className="
            bg-white/20
            px-5
            py-3
            rounded-2xl
            hover:scale-105
            transition-all
            duration-300
        "
            >

              {
                darkMode
                    ? "🌙 Dark"
                    : "☀️ Light"
              }

            </button>

          </div>

          <h1
              className="
                        text-5xl
                        font-bold
                        text-center
                        mb-10
                    "
          >
            Weather App 🌦️
          </h1>

          <SearchBar fetchWeather={fetchWeather} recentSearches={recentSearches}/>

          <WeatherCard weather={weather} loading={loading} error={error} />

        </div>

      </div>
  )
}

export default App
