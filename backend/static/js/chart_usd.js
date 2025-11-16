document.addEventListener("DOMContentLoaded", async () => {
    const canvas = document.getElementById("usdChart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    try {
        const response = await fetch("/api/usd/data");
        const data = await response.json();

        const labels = data.map(i => i.date);

        const close = data.map(i => i.close);
        const high = data.map(i => i.high);
        const low = data.map(i => i.low);
        const open = data.map(i => i.open);
        const volume = data.map(i => i.volume);

        new Chart(ctx, {
            type: "line",
            data: {
                labels,
                datasets: [
                    { label: "Close", data: close, borderColor: "red", borderWidth: 2 },
                    { label: "High", data: high, borderColor: "green", borderWidth: 2 },
                    { label: "Low", data: low, borderColor: "blue", borderWidth: 2 },
                    { label: "Open", data: open, borderColor: "orange", borderWidth: 2 },
                    { label: "Volume", data: volume, borderColor: "purple", borderWidth: 2 }
                ]
            }
        });
    } catch (error) {
        console.error("Lỗi vẽ biểu đồ USD:", error);
    }
});
