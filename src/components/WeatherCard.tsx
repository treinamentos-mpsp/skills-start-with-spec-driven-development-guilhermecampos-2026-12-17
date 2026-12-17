import { formatTemperature } from "../lib/temperature";
import { getWmoDescription, getWmoEmoji } from "../lib/wmo";
import type { WeatherData } from "../types/weather";

interface WeatherCardProps {
  data: WeatherData;
}

export function WeatherCard({ data }: WeatherCardProps) {
  const { location, current, daily } = data;
  const description = getWmoDescription(current.weather_code);

  return (
    <div className="w-full max-w-md space-y-4">
      <section
        className="w-full rounded-xl bg-white p-6 shadow-lg"
        aria-label={`Clima atual para ${location.name}`}
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {location.name}
            </h2>
            <p className="text-sm text-gray-500">
              {location.admin1 ? `${location.admin1}, ` : ""}
              {location.country}
            </p>
          </div>
          <span className="text-5xl" role="img" aria-label={description}>
            {getWmoEmoji(current.weather_code)}
          </span>
        </div>

        <div className="mt-4">
          <p className="text-6xl font-light text-gray-800">
            {formatTemperature(current.temperature_2m, "C")}
          </p>
          <p className="mt-1 text-gray-500">
            Sensação: {formatTemperature(current.apparent_temperature, "C")}
          </p>
          <p className="mt-1 text-gray-600">{description}</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
          <p>
            <span className="font-medium">Vento:</span>{" "}
            {Math.round(current.wind_speed_10m)} km/h
          </p>
          <p>
            <span className="font-medium">Umidade:</span>{" "}
            {current.relative_humidity_2m}%
          </p>
        </div>
      </section>

      <section
        className="w-full rounded-xl bg-white p-6 shadow-lg"
        aria-label={`Previsão de 7 dias para ${location.name}`}
      >
        <h2 className="text-xl font-bold text-gray-800">Previsão de 7 dias</h2>
        <ul className="mt-4 space-y-3">
          {daily.time.map((date, index) => {
            const dailyDescription = getWmoDescription(
              daily.weather_code[index],
            );

            return (
              <li
                key={date}
                className="flex items-center justify-between gap-3"
              >
                <time
                  dateTime={date}
                  className="text-sm font-medium text-gray-700"
                >
                  {date}
                </time>
                <div className="text-right text-sm text-gray-600">
                  <p>
                    Máx.{" "}
                    {formatTemperature(daily.temperature_2m_max[index], "C")}
                  </p>
                  <p>
                    Mín.{" "}
                    {formatTemperature(daily.temperature_2m_min[index], "C")}
                  </p>
                  <p>
                    <span role="img" aria-label={dailyDescription}>
                      {getWmoEmoji(daily.weather_code[index])}
                    </span>{" "}
                    {dailyDescription}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
