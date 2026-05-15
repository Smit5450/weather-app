function WeatherCard({weather, loading, error}) {

    if (error) {
        return (
            <div
                className="
                bg-red-500/20
                border
                border-red-400
                rounded-3xl
                p-10
                text-center
                shadow-2xl
            "
            >

                <h2
                    className="
                    text-3xl
                    font-bold
                    text-red-300
                "
                >
                    {error}
                </h2>

            </div>
        )
    }

    if (loading) {

        return (

            <div
                className="
                bg-white/10
                backdrop-blur-md
                rounded-3xl
                p-10
                text-center
                shadow-2xl
            "
            >

                <h2
                    className="
                    text-3xl
                    font-bold
                    animate-pulse
                "
                >
                    Loading weather... ⏳
                </h2>

            </div>
        )
    }

    if (!weather) {

        return (

            <div
                className="
                bg-white/10
                backdrop-blur-md
                rounded-3xl
                p-10
                text-center
                shadow-2xl
            "
            >

                <h2 className="text-3xl font-bold">
                    Search for a city 🌍
                </h2>

            </div>
        )
    }

    const iconCode = weather?.weather[0]?.icon

    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`

    return (

        <div
            className="
                bg-white/10
                backdrop-blur-md
                rounded-3xl
                p-10
                shadow-2xl
            "
        >

            <div
                className="
                    flex
                    flex-col
                    md:flex-row
                    justify-between
                    items-center
                    gap-8
                "
            >

                <div>

                    <h2
                        className="
                            text-4xl
                            font-bold
                            mb-2
                        "
                    >
                        {weather.name}
                    </h2>

                    <p className="text-xl text-gray-300">
                        {weather.weather[0].description.split(" ").map((word)=>word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
                    </p>

                </div>

                <img
                    src={iconUrl}
                    alt="weather icon"
                    className="w-32 h-32"
                />

                <div
                    className="
                        text-7xl
                        font-bold
                    "
                >
                    {Math.round(weather.main.temp)}°C
                </div>

            </div>

            <div
                className="
                    grid
                    grid-cols-2
                    md:grid-cols-3
                    gap-6
                    mt-10
                "
            >

                <div className="bg-white/10 p-5 rounded-2xl">
                    <p className="text-gray-300">
                        Humidity
                    </p>

                    <h3 className="text-2xl font-bold">
                        {weather.main.humidity}%
                    </h3>
                </div>

                <div className="bg-white/10 p-5 rounded-2xl">
                    <p className="text-gray-300">
                        Wind Speed
                    </p>

                    <h3 className="text-2xl font-bold">
                        {weather.wind.speed} km/h
                    </h3>
                </div>

                <div className="bg-white/10 p-5 rounded-2xl">
                    <p className="text-gray-300">
                        Feels Like
                    </p>

                    <h3 className="text-2xl font-bold">
                        {Math.round(weather.main.feels_like)}°C
                    </h3>
                </div>

            </div>

        </div>
    )
}

export default WeatherCard