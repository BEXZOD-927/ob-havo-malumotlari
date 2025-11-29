document.getElementById("getWeatherBtn").addEventListener("click", function () {
    const region = document.getElementById("regionSelect").value;

    if (!region) {
        alert("Iltimos, hududni tanlang!");
        return;
    }

    const apiKey = "c7b4ee5396d4f4ddfcf77ad6b73fa655"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${region}&appid=${apiKey}&units=metric&lang=uz`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod !== 200) {
                alert("Hudud bo‘yicha ob-havo topilmadi.");
                return;
            }

            document.getElementById("cityName").innerText = data.name;
            document.getElementById("temperature").innerText = data.main.temp + " °C";
            document.getElementById("condition").innerText = data.weather[0].description;
            document.getElementById("humidity").innerText = data.main.humidity + " %";
            document.getElementById("wind").innerText = data.wind.speed + " m/s";

            document.getElementById("weatherResult").classList.remove("hidden");
        })
        .catch(() => {
            alert("Ob-havo ma'lumotini olishda xatolik yuz berdi.");
        });
});
