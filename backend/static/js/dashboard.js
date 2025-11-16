// =============================
// 0. Load giá vàng & USD realtime
// =============================
async function loadPrices() {
    try {
        const goldRes = await fetch("/api/gold/price");
        const goldData = await goldRes.json();

        document.getElementById("current-gold-price").innerText =
            goldData.gold_price.toLocaleString("vi-VN");

        document.getElementById("update-time").innerText =
            new Date().toLocaleTimeString();

        const usdRes = await fetch("/api/usd/price");
        const usdData = await usdRes.json();

        document.getElementById("current-usd-vnd").innerText =
            usdData.usd_price.toLocaleString("vi-VN");

    } catch (err) {
        console.error("❌ Load price error:", err);
    }
}

loadPrices();
setInterval(loadPrices, 5000);


// =============================
// LOAD USERNAME (ĐÃ FIX URL)
// =============================
async function loadUser() {
    try {
        const res = await fetch("/auth/api/user/me");   // <-- ĐÃ SỬA
        if (!res.ok) throw new Error("User not logged in");

        const data = await res.json();
        document.getElementById("username").innerText = data.email;

    } catch (err) {
        console.warn("⚠ Không load được username:", err);
    }
}
loadUser();


// =============================
// LOAD PORTFOLIO SUMMARY
// =============================
async function loadPortfolioSummary() {
    try {
        const resHistory = await fetch("/api/trade/history");
        const trades = await resHistory.json();

        const res = await fetch("/api/trade/portfolio");
        const pf = await res.json();

        document.getElementById("position-summary").innerText =
            pf.position.toLocaleString("vi-VN");

        document.getElementById("avg-cost-summary").innerText =
            pf.avg_cost.toLocaleString("vi-VN");

        document.getElementById("mark-price-summary").innerText =
            pf.mark_price.toLocaleString("vi-VN");

        document.getElementById("realized-summary").innerText =
            pf.realized.toLocaleString("vi-VN");

        document.getElementById("unrealized-summary").innerText =
            pf.unrealized.toLocaleString("vi-VN");

        document.getElementById("total-pnl-summary").innerText =
            (pf.realized + pf.unrealized).toLocaleString("vi-VN");

        document.getElementById("trade-count-summary").innerText =
            trades.length;

    } catch (err) {
        console.error("❌ loadPortfolioSummary error:", err);
    }
}

loadPortfolioSummary();
setInterval(loadPortfolioSummary, 5000);


// ======================================================
// CHART SECTION
// ======================================================
document.addEventListener("DOMContentLoaded", () => {

    function safeDestroy(chartVarName) {
        const ch = window[chartVarName];
        if (ch && typeof ch.destroy === "function") {
            try { ch.destroy(); } catch (e) { console.warn("Destroy fail", e); }
            window[chartVarName] = null;
        }
    }

    // -----------------------------------
    // 1) Trade Scatter (Buy / Sell)
    // -----------------------------------
    async function loadTradeScatter() {
        try {
            const res = await fetch("/api/trade/history");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const trades = await res.json();

            const canvas = document.getElementById("tradeScatterChart");
            if (!canvas) return;

            safeDestroy("tradeScatterChart");

            if (!Array.isArray(trades) || trades.length === 0) {
                const ctx = canvas.getContext("2d");
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.fillStyle = "#9ca3af";
                ctx.font = "16px sans-serif";
                ctx.textAlign = "center";
                ctx.fillText("Không có giao dịch để hiển thị", canvas.width / 2, canvas.height / 2);
                return;
            }

            const labels = trades.map(t => {
                const d = new Date(t.timestamp);
                return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
            });

            const buyPoints = trades
                .map((t, i) => ({ x: i, y: Number(t.price), label: labels[i] }))
                .filter((p, i) => trades[i].side === "buy");

            const sellPoints = trades
                .map((t, i) => ({ x: i, y: Number(t.price), label: labels[i] }))
                .filter((p, i) => trades[i].side === "sell");

            const ctx = canvas.getContext("2d");
            window.tradeScatterChart = new Chart(ctx, {
                type: "scatter",
                data: {
                    labels,
                    datasets: [
                        {
                            label: "Buy",
                            data: buyPoints,
                            pointRadius: 6,
                            backgroundColor: "rgba(34,197,94,0.9)",
                            pointHoverRadius: 8,
                        },
                        {
                            label: "Sell",
                            data: sellPoints,
                            pointRadius: 6,
                            backgroundColor: "rgba(239,68,68,0.9)",
                            pointHoverRadius: 8,
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { labels: { color: "#fff" } },
                    },
                    scales: {
                        x: { ticks: { color: "#ccc" } },
                        y: { ticks: { color: "#ccc" } }
                    }
                }
            });

        } catch (err) {
            console.error("❌ loadTradeScatter error:", err);
        }
    }

    // -----------------------------------
    // 2) PNL timeline chart
    // -----------------------------------
    async function loadPNLChart() {
        try {
            const res = await fetch("/api/trade/pnl/timeline");
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const raw = await res.json();

            const canvas = document.getElementById("pnlLineChart");
            if (!canvas) return;

            safeDestroy("pnlLineChart");

            const labels = raw.map(r => {
                const d = new Date(r.timestamp);
                return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
            });

            const realized = raw.map(r => Number(r.realized));
            const position = raw.map(r => Number(r.position));

            const ctx = canvas.getContext("2d");
            window.pnlLineChart = new Chart(ctx, {
                type: "line",
                data: {
                    labels,
                    datasets: [
                        {
                            label: "Realized PNL",
                            data: realized,
                            borderColor: "rgba(245,158,11,1)",
                            backgroundColor: "rgba(245,158,11,0.12)",
                            tension: 0.25,
                            fill: true,
                        },
                        {
                            label: "Position",
                            data: position,
                            borderColor: "rgba(14,165,233,1)",
                            backgroundColor: "rgba(14,165,233,0.12)",
                            tension: 0.25,
                            fill: true,
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { labels: { color: "#fff" } } },
                    scales: {
                        x: { ticks: { color: "#ccc" } },
                        y: { ticks: { color: "#ffd880" } },
                    }
                }
            });

        } catch (err) {
            console.error("❌ loadPNLChart error:", err);
        }
    }

    loadTradeScatter();
    loadPNLChart();

    setInterval(() => {
        loadTradeScatter();
        loadPNLChart();
    }, 8000);

    window.reloadDashboardCharts = () => {
        loadTradeScatter();
        loadPNLChart();
    };

});
