let chart;

function calculateLife() {
    let age = document.getElementById("age").value;
    let percent = (age / 75) * 100;

    document.getElementById("lifeResult").innerText =
        percent.toFixed(1) + "% of life completed";

    document.getElementById("progress").style.width = percent + "%";
}

function generateAdvice() {
    let sleep = document.getElementById("sleep").value;
    let study = document.getElementById("study").value;
    let spending = document.getElementById("spending").value;

    let advice = "";

    if (sleep < 6) advice += "⚠️ Sleep more. ";
    if (study < 2) advice += "📚 Study more. ";
    if (spending > 50) advice += "💸 Reduce spending. ";

    if (advice === "") advice = "✅ You're doing great!";

    document.getElementById("feedback").innerText = advice;

    updateChart(sleep, study, spending);
    saveData(sleep, study, spending);
}

function speakAdvice() {
    let text = document.getElementById("feedback").innerText;
    let speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.9;
    window.speechSynthesis.speak(speech);
}

function updateChart(sleep, study, spending) {
    let ctx = document.getElementById("chart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Sleep", "Study", "Spending"],
            datasets: [{
                label: "Daily Stats",
                data: [sleep, study, spending]
            }]
        }
    });
}

function saveData(sleep, study, spending) {
    localStorage.setItem("lifeData", JSON.stringify({ sleep, study, spending }));
}

function loadData() {
    let data = JSON.parse(localStorage.getItem("lifeData"));

    if (data) {
        document.getElementById("sleep").value = data.sleep;
        document.getElementById("study").value = data.study;
        document.getElementById("spending").value = data.spending;
        updateChart(data.sleep, data.study, data.spending);
    }
}

// run when page loads
window.onload = () => {
    loadData();
    document.body.style.opacity = 0;
    document.body.style.transition = "opacity 0.8s";
    document.body.style.opacity = 1;
};


window.onload = loadData;