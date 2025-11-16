document.addEventListener("DOMContentLoaded", async () => {
    try {
        const res = await fetch("/api/gold/data");
        const data = await res.json();

        // Yahoo format
        const labels = data.map(x => x.Date);
        const close = data.map(x => x.Close);
        const high = data.map(x => x.High);
        const low = data.map(x => x.Low);
        const open = data.map(x => x.Open);
        const volume = data.map(x => x.Volume);

        const ctx = document.getElementById("goldChart");

        new Chart(ctx, {
            type: "line",
            data: {
                labels,
                datasets: [
                    { label: "Close", data: close, borderWidth: 2 },
                    { label: "High", data: high, borderWidth: 2 },
                    { label: "Low", data: low, borderWidth: 2 },
                    { label: "Open", data: open, borderWidth: 2 },
                    { label: "Volume", data: volume, borderWidth: 2 }
                ]
            }
        });
    } catch (err) {
        console.error("Lỗi vẽ biểu đồ vàng:", err);
    }
});
