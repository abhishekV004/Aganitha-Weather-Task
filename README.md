# 🌤️ Weather Now

Weather Now is a simple, responsive weather application built with **ReactJS** that allows users to check the current weather conditions of any city worldwide. It fetches real-time weather data using the **Open-Meteo API** and displays details like temperature, humidity, wind speed, and conditions in a clean and modern UI.

---

## 🚀 Live Demo
- **Live:** [https://aganitha-weather-now.netlify.app](https://aganitha-weather-now.netlify.app)

## 🚀 Features

- 🌍 **Search by City Name** – Enter any city to get live weather details.  
- 🌡️ **Temperature in Celsius** – Displays temperature by default in Celsius.  
- 💨 **Additional Details** – Includes humidity, wind speed, and conditions.  
- 🎨 **Modern UI** – Styled with Tailwind CSS and enhanced with a gradient background.  
- 📱 **Responsive Design** – Works smoothly on both desktop and mobile.  
- 🔑 **No API Key Required** – Uses Open-Meteo (completely free).  

---

## 🛠️ Tech Stack

- **Frontend:** ReactJS  
- **Styling:** Tailwind CSS  
- **API:** Open-Meteo API ([https://open-meteo.com](https://open-meteo.com))  
- **Deployment:** Netlify

---

## ⚙️ Installation & Setup

1. **Clone the repository**  
   ```bash
   git clone https://github.com/your-username/weather-now.git
   cd weather-now
   ```

2. **Install dependencies**  
   ```bash
   npm install
   ```

3. **Run the development server**  
   ```bash
   npm run dev
   ```

4. **Build for production**  
   ```bash
   npm run build
   ```

---

## 🔗 Example API Usage

Open-Meteo doesn’t need an API key.  
Here’s an example fetch request (for latitude, longitude of Delhi):  

```js
const response = await fetch(
  "https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.23&current_weather=true"
);
const data = await response.json();
console.log(data.current_weather);
```

---

## 📝 Notes for Developers

- **City Search Handling:** Since Open-Meteo requires latitude & longitude, you’ll need to fetch them using a **geocoding API** (like [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api)).  
- **Error Handling:** Show clear messages if the city is not found.  
- **Units:** Currently displays Celsius; you can extend to Fahrenheit by modifying query parameters.  
- **Future Improvements:**  
  - Add **multi-day forecast** (Open-Meteo supports hourly/daily forecasts).  
  - Add **dynamic backgrounds** based on weather (sunny, rainy, cloudy, etc.).  
  - Implement **geolocation** to detect user’s current weather automatically.  

---

## 📌 Deployment

- Run:  
  ```bash
  npm run build
  ```  
- Upload the `/dist` folder to **Netlify**.  

---

## 👨‍💻 Author

- **Abhishek Vishwakarma** – [Your GitHub](https://github.com/V004)  
