async function updateRealtimePrice() {
    try {
        const res = await fetch("/api/gold/price");
        const data = await res.json();

        const current = Number(data.gold_price);

        document.getElementById("current-gold-price").textContent =
            current.toLocaleString("vi-VN");

        document.getElementById("update-time").textContent =
            new Date().toLocaleTimeString("vi-VN");

        // gọi lại portfolio để cập nhật lãi/lỗ
        loadPortfolio();

    } catch (err) {
        console.error("Realtime price error:", err);
    }
}

updateRealtimePrice();
setInterval(updateRealtimePrice, 2000);
