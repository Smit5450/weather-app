import { useState } from "react"

function SearchBar({
                       fetchWeather,
                       recentSearches
                   }) {

    const [city, setCity] = useState("")

    function handleSearch() {

        if (city.trim() === "") return

        fetchWeather(city)

        setCity("")
    }

    return (

        <div className="mb-10">

            {/* Search Input Section */}
            <div
                className="
                    flex
                    flex-col
                    md:flex-row
                    gap-4
                "
            >

                <input
                    type="text"
                    placeholder="Enter city..."
                    value={city}

                    onChange={(e) =>
                        setCity(e.target.value)
                    }

                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSearch()
                        }
                    }}

                    className="
                        flex-1
                        px-5
                        py-4
                        rounded-2xl
                        text-white
                        outline-none
                        text-lg
                    "
                />

                <button

                    onClick={handleSearch}

                    className="
                        bg-blue-500
                        px-8
                        py-4
                        rounded-2xl
                        font-semibold
                        hover:scale-105
                        transition-all
                        duration-300
                    "
                >
                    Search
                </button>

            </div>

            {/* Recent Searches */}
            {
                recentSearches.length > 0 && (

                    <div className="mt-5">

                        <h3
                            className="
                                text-lg
                                font-semibold
                                mb-3
                            "
                        >
                            Recent Searches:
                        </h3>

                        <div
                            className="
                                flex
                                flex-wrap
                                gap-3
                            "
                        >

                            {
                                recentSearches.map(
                                    (item, index) => (

                                        <button
                                            key={index}

                                            onClick={() =>
                                                fetchWeather(item)
                                            }

                                            className="
                                                bg-white/10
                                                px-4
                                                py-2
                                                rounded-xl
                                                hover:bg-white/20
                                                transition-all
                                                duration-300
                                            "
                                        >
                                            {item}
                                        </button>
                                    )
                                )
                            }

                        </div>

                    </div>
                )
            }

        </div>
    )
}

export default SearchBar