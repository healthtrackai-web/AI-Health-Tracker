function selectMood(button) {

    const buttons = document.querySelectorAll(".mood-button");

    buttons.forEach(function(item) {
        item.classList.remove("selected");
    });

    button.classList.add("selected");
}
function selectEnergy(button) {

    const buttons = document.querySelectorAll(".energy-button");

    buttons.forEach(function(item) {
        item.classList.remove("selected");
    });

    button.classList.add("selected");
}
function submitCheckin() {
    const sleep = document.getElementById("sleep").value;
    const water = document.getElementById("water").value;
    const symptoms = document.getElementById("symptoms").value;

    const moodButton = document.querySelector(".mood-button.selected");
    const energyButton = document.querySelector(".energy-button.selected");

    if (!moodButton) {
        alert("Please select your mood first 😊");
        return;
    }

    if (!energyButton) {
        alert("Please select your energy level ⚡");
        return;
    }

    const healthData = {
        mood: moodButton.textContent.trim(),
        sleep: sleep,
        water: water,
        energy: energyButton.textContent.trim(),
        symptoms: symptoms
    };

    // Save latest check-in
    localStorage.setItem("healthData", JSON.stringify(healthData));

    // Save check-in history
    let history = JSON.parse(localStorage.getItem("healthHistory")) || [];

    history.push({
        ...healthData,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("healthHistory", JSON.stringify(history));
    localStorage.setItem("aiLoading", "true");

    // Show success notification
    const successModal = document.getElementById("success-modal");
    const successDetails = document.getElementById("success-details");

    if (!successModal || !successDetails) {
        alert("Your check-in has been saved! 😊");
        window.location.href = "dashboard.html";
        return;
    }

    successDetails.textContent =
        `😊 Mood: ${healthData.mood}\n` +
        `😴 Sleep: ${sleep} hours\n` +
        `💧 Water: ${water} glasses\n` +
        `⚡ Energy: ${healthData.energy}\n` +
        `📝 Symptoms: ${symptoms || "None"}`;

    successModal.style.display = "flex";
}

function closeSuccessModal() {
    window.location.href = "dashboard.html";
}
function loadDashboard() {

    const savedData = localStorage.getItem("healthData");

    if (!savedData) {
        return;
    }

    const healthData = JSON.parse(savedData);
    const insightElement = document.getElementById("ai-insight");

    document.getElementById("dashboard-mood").textContent = healthData.mood;
    document.getElementById("dashboard-sleep").textContent = healthData.sleep + " hours";
    document.getElementById("dashboard-water").textContent = healthData.water + " glasses";
    document.getElementById("dashboard-energy").textContent = healthData.energy;
    document.getElementById("dashboard-symptoms").textContent = healthData.symptoms;
}

if (document.querySelector(".dashboard-page")) {
    loadDashboard();
}

function loadDashboard() {

    const savedData = localStorage.getItem("healthData");

    if (!savedData) {
        return;
    }

    const healthData = JSON.parse(savedData);

    document.getElementById("dashboard-mood").textContent = healthData.mood;
    document.getElementById("dashboard-sleep").textContent = healthData.sleep + " hours";
    document.getElementById("dashboard-water").textContent = healthData.water + " glasses";
    document.getElementById("dashboard-energy").textContent = healthData.energy;
    document.getElementById("dashboard-symptoms").textContent = healthData.symptoms;


    // AI HEALTH INSIGHT

    let insights = [];
    
const lowSleepAndEnergy =
    Number(healthData.sleep) < 6 &&
    healthData.energy === "Low";

    if (healthData.mood.includes("😔")) {
    insights.push(
        "💚 Your mood seems a little low today. Take some time for yourself and do something that helps you feel comfortable."
    );
}

if (healthData.mood.includes("😡")) {
    insights.push(
        "🌿 It seems like you're feeling frustrated today. Taking a short break and giving yourself some quiet time may help."
    );
}

if (healthData.mood.includes("😊")) {
    insights.push(
        "✨ Your mood looks positive today! Keep doing things that support your well-being."
    );
}

    if (healthData.energy === "Low" && !lowSleepAndEnergy) {
    insights.push(
        "⚡ Your energy level is low today. Try to give yourself enough time to rest and recharge."
    );
}

    if (Number(healthData.sleep) < 6 && !lowSleepAndEnergy) {
    insights.push(
        "😴 You may need more rest. Try to maintain a regular sleep schedule."
    );
}

    if (healthData.water < 4) {
    insights.push(
        "💧 Your water intake is a little low. Remember to drink water regularly throughout the day."
    );
}

    if (healthData.symptoms && healthData.symptoms.trim() !== "") {
    insights.push(
        "🌿 You mentioned feeling some symptoms today. Pay attention to how you feel and give yourself time to rest."
    );
}

    if (insights.length === 0) {
    insights.push(
        "✨ Your daily wellness looks fairly balanced today. Keep taking care of yourself and maintaining healthy habits!"
    );
}

let summary = "";

if (healthData.energy === "Low") {
    summary = "Your energy seems a little low today.";
} else if (healthData.energy === "High") {
    summary = "You seem to have good energy today!";
} else {
    summary = "Your energy level looks fairly balanced today.";
}

if (healthData.sleep < 6) {
    summary += " Getting enough rest may help you feel better.";
} else if (healthData.sleep >= 8) {
    summary += " You seem to be getting a good amount of sleep.";
}

if (healthData.water < 4) {
    summary += " Remember to drink water regularly.";
}
    const finalInsight = insights.join(" ");

    document.getElementById("ai-insight").textContent = finalInsight;
}

function showDate() {

    const today = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("current-date").textContent =
        today.toLocaleDateString("en-US", options);
}

if (document.querySelector(".dashboard-page")) {
    loadDashboard();
    showDate();
}

function loadHealthHistory() {
    const historyContainer = document.getElementById("health-history");

    if (!historyContainer) return;

    const history = JSON.parse(
        localStorage.getItem("healthHistory")
    ) || [];

    if (history.length === 0) {
        historyContainer.innerHTML =
            "<p>No check-in history yet.</p>";
        return;
    }

    historyContainer.innerHTML = "";

    history.slice().reverse().forEach(function (entry) {
        const item = document.createElement("div");
        item.className = "history-item";

        const date = document.createElement("p");
        date.textContent = "📅 " + entry.date;

        const details = document.createElement("p");
        details.textContent =
            "Mood: " + entry.mood +
            " | Sleep: " + entry.sleep + " hours" +
            " | Water: " + entry.water + " glasses" +
            " | Energy: " + entry.energy;

        const symptoms = document.createElement("p");
        symptoms.textContent =
            "Symptoms: " + (entry.symptoms || "None");

        item.append(date, details, symptoms);
        historyContainer.appendChild(item);
    });
}

loadHealthHistory();
// TRANSLATE AI HEALTH INSIGHT

function translateInsight() {
    const insightElement = document.getElementById("ai-insight");
    const translateButton = document.getElementById("translate-btn");

    if (!insightElement || !translateButton) return;

    // Save original English insight
    if (!insightElement.dataset.original) {
        insightElement.dataset.original = insightElement.textContent;
    }

    const translations = {
        "💚 Your mood seems a little low today. Take some time for yourself and do something that helps you feel comfortable.":
        "💚 Suasana hatimu tampaknya sedang kurang baik hari ini. Luangkan waktu untuk dirimu sendiri dan lakukan sesuatu yang membuatmu nyaman.",

        "🌿 It seems like you're feeling frustrated today. Taking a short break and giving yourself some quiet time may help.":
        "🌿 Sepertinya kamu sedang merasa frustrasi hari ini. Beristirahat sejenak dan meluangkan waktu untuk menenangkan diri mungkin dapat membantu.",

        "✨ Your mood looks positive today! Keep doing things that support your well-being.":
        "✨ Suasana hatimu terlihat positif hari ini! Terus lakukan hal-hal yang mendukung kesejahteraanmu.",

        "⚡ Your energy level is low today. Try to give yourself enough time to rest and recharge.":
        "⚡ Tingkat energimu sedang rendah hari ini. Cobalah meluangkan waktu yang cukup untuk beristirahat dan memulihkan energi.",

        "😴 You may need more rest. Try to maintain a regular sleep schedule.":
        "😴 Kamu mungkin membutuhkan lebih banyak istirahat. Cobalah menjaga jadwal tidur yang teratur.",

        "💧 Your water intake is a little low. Remember to drink water regularly throughout the day.":
        "💧 Asupan air minummu sedikit rendah. Ingatlah untuk minum air secara teratur sepanjang hari.",

        "🌿 You mentioned feeling some symptoms today. Pay attention to how you feel and give yourself time to rest.":
        "🌿 Kamu menyebutkan beberapa keluhan hari ini. Perhatikan kondisi tubuhmu dan berikan waktu untuk beristirahat.",

        "✨ Your daily wellness looks fairly balanced today. Keep taking care of yourself and maintaining healthy habits!":
        "✨ Kondisi keseharianmu terlihat cukup seimbang hari ini. Terus jaga dirimu dan pertahankan kebiasaan sehat!"
    };

    const originalText = insightElement.dataset.original;

    if (translateButton.dataset.language !== "id") {
        let translatedText = originalText;

        Object.entries(translations).forEach(([english, indonesian]) => {
            translatedText = translatedText.replace(english, indonesian);
        });

        insightElement.textContent = translatedText;
        translateButton.textContent = "🌐 Translate to English";
        translateButton.dataset.language = "id";

    } else {
        insightElement.textContent = originalText;
        translateButton.textContent = "🌐 Translate to Indonesian";
        translateButton.dataset.language = "en";
    }
}
function loadWeeklyRecap() {
    const recapContainer = document.getElementById("weekly-summary");

    if (!recapContainer) return;

    const history = JSON.parse(localStorage.getItem("healthHistory")) || [];

    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 6);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    console.log("Semua riwayat:", history);
console.log("Tanggal hari ini:", today);

    const weeklyData = history.filter(entry => {
    const datePart = entry.date.split(",")[0];
    const parts = datePart.split("/");

    const day = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const year = Number(parts[2]);

    const entryDate = new Date(year, month, day);

    return !isNaN(entryDate.getTime()) &&
        entryDate >= sevenDaysAgo &&
        entryDate <= today;
});

    if (weeklyData.length === 0) {
        recapContainer.innerHTML = `
            <p>No check-in data found in the last 7 days.</p>
            <p>Start tracking your daily wellness to see your weekly recap!</p>
        `;
        return;
    }

    const average = values => {
        const numbers = values
            .map(value => parseFloat(value))
            .filter(value => !isNaN(value));

        if (numbers.length === 0) return "-";

        return (numbers.reduce((a, b) => a + b, 0) / numbers.length)
            .toFixed(1);
    };

    const mostFrequent = values => {
        const counts = {};

        values.forEach(value => {
            if (value) {
                counts[value] = (counts[value] || 0) + 1;
            }
        });

        const result = Object.entries(counts)
            .sort((a, b) => b[1] - a[1]);

        return result.length ? result[0][0] : "-";
    };

    const averageSleep = average(weeklyData.map(entry => entry.sleep));
    const averageWater = average(weeklyData.map(entry => entry.water));
    const commonMood = mostFrequent(weeklyData.map(entry => entry.mood));
    const commonEnergy = mostFrequent(weeklyData.map(entry => entry.energy));

    const symptoms = weeklyData
        .map(entry => entry.symptoms)
        .filter(symptom => symptom && symptom.trim() !== "");

    let conclusion = "Keep tracking your daily wellness to understand your habits over time.";

    if (parseFloat(averageSleep) < 7) {
        conclusion = "Your average sleep duration is relatively low. Try to maintain a consistent sleep schedule.";
    } else {
        conclusion = "Your average sleep duration is at least 7 hours. Keep maintaining a consistent rest routine.";
    }
let indonesianConclusion = "";

if (parseFloat(averageSleep) < 7) {
    indonesianConclusion = "Rata-rata waktu tidurmu kurang dari 7 jam. Cobalah menjaga jadwal tidur yang teratur.";
} else {
    indonesianConclusion = "Rata-rata waktu tidurmu mencapai setidaknya 7 jam. Pertahankan rutinitas istirahat yang teratur.";
}
    recapContainer.innerHTML = `
        <div class="weekly-stats">
            <p><strong>Total Check-ins:</strong> ${weeklyData.length}</p>
            <p><strong>Average Sleep:</strong> ${averageSleep} hours</p>
            <p><strong>Average Water:</strong> ${averageWater}</p>
            <p><strong>Most Frequent Mood:</strong> ${commonMood}</p>
            <p><strong>Most Frequent Energy:</strong> ${commonEnergy}</p>
        </div>

        <div class="weekly-symptoms">
            <h3>Symptom Recap</h3>
            <p>${symptoms.length ? symptoms.join(", ") : "No symptoms recorded."}</p>
        </div>

        <div class="weekly-conclusion">
    <h3>Weekly Conclusion</h3>

    <p><strong>English:</strong> ${conclusion}</p>

    <p><strong>Bahasa Indonesia:</strong> ${indonesianConclusion}</p>

    <p class="disclaimer">
        This recap is based on your recorded check-ins and is not a medical diagnosis.
        <br>
        Ringkasan ini berdasarkan catatan check-in dan bukan merupakan diagnosis medis.
    </p>
</div>
    `;
}

loadWeeklyRecap();