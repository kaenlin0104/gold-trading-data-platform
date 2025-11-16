document.addEventListener("DOMContentLoaded", async () => {
    try {
        // GOLD
        const goldRes = await fetch("/api/gold/data");
        const goldData = await goldRes.json();
        const lastGold = goldData[goldData.length - 1];

        document.getElementById("current-gold-price").textContent =
            Number(lastGold.close).toLocaleString("vi-VN") + " VND";

        // USD
        const usdRes = await fetch("/api/usd/data");
        const usdData = await usdRes.json();
        const lastUsd = usdData[usdData.length - 1];

        document.getElementById("current-usd-vnd").textContent =
            Number(lastUsd.close).toLocaleString("vi-VN");

        // TIME
        document.getElementById("update-time").textContent =
            new Date().toLocaleTimeString("vi-VN");

    } catch (e) {
        console.error("Lỗi load giá realtime:", e);
    }
});
