# Weather Dashboard 
Project Overview:

The Weather Dashboard is a React-based frontend application that retrieves historical weather data for Delhi, India using the Open-Meteo Archive API.

The application allows users to:
*Load weather data for a selected year
*Search weather details by specific date
*Search weather details by specific month
*Calculate High, Median, and Minimum temperature for filtered results

The app uses Delhi’s geographical coordinates:
Latitude: 28.6139
Longitude: 77.2090

Features:

✔ Load full year weather data
✔ Filter by exact date
✔ Filter by month (01–12)
✔ Get temperature statistics (High, Median, Min)
✔ Dynamic table rendering

Tech Stack
React.js
JavaScript (ES6)
Fetch API
HTML & Inline CSS
Open-Meteo Archive API

Setup & Run Instructions:
1️. Install Node.js
Make sure Node.js is installed.

Check:
node -v
npm -v

2️. Create React App (If Not Already Created)
npm create vite@latest weather-ui
cd weather-ui

3️. Install Dependencies
No additional libraries are required.

Run:
npm install

4️. Start Application
npm start

Application runs at:
http://localhost:5173/

API Details
This project uses the Open-Meteo Archive API.

https://archive-api.open-meteo.com/v1/archive?latitude=${LAT}&longitude=${LON}&start_date=${year}-01-01&end_date=${year}-12-31&daily=temperature_2m_max,temperature_2m_min&timezone=auto

Output:

<img width="617" height="852" alt="Screenshot 2026-02-25 145603" src="https://github.com/user-attachments/assets/fb0281e4-0b2a-4e89-8e1c-3e532338f9a6" />

<img width="1255" height="844" alt="Screenshot 2026-02-25 145643" src="https://github.com/user-attachments/assets/d47ffa8b-a3d8-4520-9ccb-fd6a96129709" />

<img width="565" height="873" alt="Screenshot 2026-02-25 145722" src="https://github.com/user-attachments/assets/fb3f4e44-e81b-48d4-901c-d0672b407548" />

<img width="362" height="1017" alt="Screenshot 2026-02-25 145816" src="https://github.com/user-attachments/assets/35409f24-fca1-4e3f-883e-c57c5f2cc529" />

<img width="1296" height="1017" alt="Screenshot 2026-02-25 145936" src="https://github.com/user-attachments/assets/a4276dfe-db6b-4a02-8923-2bf33a5f7050" />


