import { useState } from "react";

function WeatherApp() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [year, setYear] = useState("");
  const [month, setMonth] = useState("");
  const [date, setDate] = useState("");

  const LAT = 28.6139;
  const LON = 77.2090;

  const fetchWeatherData = async () => {
    if (!year) {
      alert("Enter year first");
      return;
    }
    try {
      const response = await fetch(
        `https://archive-api.open-meteo.com/v1/archive?latitude=${LAT}&longitude=${LON}&start_date=${year}-01-01&end_date=${year}-12-31&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
      );

      const result = await response.json();
      const formattedData = result.daily.time.map((day, index) => ({
        date: day,
        max: result.daily.temperature_2m_max[index],
        min: result.daily.temperature_2m_min[index],
      }));

      setData(formattedData);
      alert("Data Loaded Successfully!");
    } catch (error) {
      alert("Error fetching data");
    }
  };

  const filterByDate = () => {
    const result = data.filter((item) => item.date === date);
    setFiltered(result);
  };

  const filterByMonth = () => {
  if (!month) {
    alert("Enter month");
    return;
  }
  const formattedMonth = month.padStart(2, "0");
  const result = data.filter(
    (item) => item.date.split("-")[1] === formattedMonth
  );
  setFiltered(result);
};

 const getMonthlyStats = () => {
  if (filtered.length === 0) {
    alert("Filter data first (by date or month)");
    return;
  }

  const temps = filtered.map((item) => item.max);
  const sortedTemps = [...temps].sort((a, b) => a - b);

  const high = Math.max(...temps);
  const low = Math.min(...temps);
  const median =sortedTemps[Math.floor(sortedTemps.length / 2)];

  alert(`High: ${high}°C\nMedian: ${median}°C\nMin: ${low}°C`);
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>Weather Dashboard</h1>

      <h3>Enter Year First</h3>
      <input type="text"placeholder="Enter Year "value={year}
        onChange={(e) => setYear(e.target.value)}/>
      <button onClick={fetchWeatherData}>Load Weather Data</button><hr />

      <h3>Get Weather by Date</h3>
      <input type="date"value={date} onChange={(e) => setDate(e.target.value)}/>
      <button onClick={filterByDate}>Search</button>

      <h3>Get Weather by Month</h3>
      <input type="text"placeholder="Enter Month "value={month} onChange={(e) => setMonth(e.target.value)}/>
      <button onClick={filterByMonth}>Search</button>

      <h3>Get Status </h3>
      <button onClick={getMonthlyStats}>Get Status</button><hr />

      {filtered.length > 0 && (
        <table border="1">
          <thead>
            <tr>
              <th>Date</th>
              <th>Max Temp</th>
              <th>Min Temp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item, index) => (
              <tr key={index}>
                <td>{item.date}</td>
                <td>{item.max}</td>
                <td>{item.min}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WeatherApp;