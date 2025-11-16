document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("goldPriceChart");
    if (!canvas) return;

    let goldChart = null;

    async function loadHistoryChart() {
        try {
            const start = document.getElementById("start-date").value || "2010-01-01";
            const end = document.getElementById("end-date").value || new Date().toISOString().slice(0, 10);

            const res = await fetch(`/api/gold/data?start=${start}&end=${end}`);
            const raw = await res.json();
            console.log("History API:", raw);

            const labels = raw.map(r => r.Date);
            const prices = raw.map(r => r.Close);

            if (goldChart) goldChart.destroy();

            goldChart = new Chart(canvas.getContext("2d"), {
                type: "line",
                data: {
                    labels,
                    datasets: [{
                        label: "Giá vàng",
                        data: prices,
                        borderWidth: 2,
                        borderColor: "#FFD700",
                        backgroundColor: "rgba(255,215,0,0.25)",
                        fill: true,
                        tension: 0.3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        } catch (err) {
            console.error("❌ Chart load error:", err);
        }
    }

    window.loadHistoryChart = loadHistoryChart;

    document.getElementById("load-history-btn").onclick = loadHistoryChart;

    document.querySelectorAll(".range-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const days = parseInt(btn.dataset.days);
            const end = new Date();
            const start = new Date();
            start.setDate(start.getDate() - days);

            document.getElementById("start-date").value = start.toISOString().slice(0, 10);
            document.getElementById("end-date").value = end.toISOString().slice(0, 10);

            loadHistoryChart();
        });
    });
});
