// ===============================
// LOAD PORTFOLIO
// ===============================
async function loadPortfolio() {
    const qtyEl = document.getElementById("position-qty");
    const avgEl = document.getElementById("avg-cost");
    const pnlEl = document.getElementById("total-pnl");
    const rEl = document.getElementById("realized-pnl");
    const uEl = document.getElementById("unrealized-pnl");

    // Nếu không có panel này thì bỏ qua (tránh lỗi null)
    if (!qtyEl || !avgEl || !pnlEl) return;

    try {
        const trades = await (await fetch("/api/trade/history")).json();
        const price = (await (await fetch("/api/gold/price")).json()).gold_price;

        const res = await fetch("/api/trade/compute", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ trades, price })
        });

        const pf = await res.json();

        qtyEl.textContent = pf.position ?? 0;
        avgEl.textContent = Math.round(pf.avg_cost).toLocaleString();
        pnlEl.textContent = Math.round(pf.unrealized).toLocaleString();

        if (rEl) rEl.textContent = Math.round(pf.realized).toLocaleString();
        if (uEl) uEl.textContent = Math.round(pf.unrealized).toLocaleString();

    } catch (err) {
        console.error("❌ Load portfolio error:", err);
    }
}

// ===============================
// LOAD TRADE HISTORY
// ===============================
async function loadHistory() {
    try {
        const rows = await (await fetch("/api/trade/history")).json();
        const box = document.getElementById("trade-history-box");

        if (!box) return;

        box.innerHTML = "";

        rows.forEach(t => {
            box.innerHTML += `
                <div class="p-2 bg-gray-700 rounded flex justify-between">
                    <span>${t.timestamp}</span>
                    <span class="${t.side === "buy" ? "text-green-400" : "text-red-400"}">${t.side.toUpperCase()}</span>
                    <span>${t.quantity}</span>
                    <span>${t.price.toLocaleString("vi-VN")}</span>
                </div>
            `;
        });

    } catch (err) {
        console.error("❌ Load history error:", err);
    }
}

// ===============================
// SEND TRADE (FADE MESSAGE)
// ===============================
async function sendTrade(side) {

    const qtyInput = document.getElementById("trade-qty");
    const msgEl = document.getElementById("trade-msg");

    const qty = qtyInput.value;

    function showMsg(text) {
        msgEl.innerText = text;
        msgEl.classList.remove("opacity-0");
        msgEl.classList.add("opacity-100");
        setTimeout(() => {
            msgEl.classList.remove("opacity-100");
            msgEl.classList.add("opacity-0");
        }, 2000);
    }

    if (!qty || qty <= 0) {
        showMsg("Số lượng không hợp lệ");
        return;
    }

    try {
        const res = await fetch("/api/trade/execute", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({ side, quantity: qty })
        });

        const out = await res.json();

        if (out.error) {
            showMsg(out.error);
        } else {
            showMsg("Giao dịch thành công!");
            qtyInput.value = "";
            await loadHistory();
            await loadPortfolio();
        }

    } catch (err) {
        console.error("❌ Trade error", err);
        showMsg("Lỗi gửi giao dịch");
    }
}

// ===============================
// EVENT BIND
// ===============================
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("btn-buy"))
        document.getElementById("btn-buy").onclick = () => sendTrade("buy");

    if (document.getElementById("btn-sell"))
        document.getElementById("btn-sell").onclick = () => sendTrade("sell");

    loadHistory();
    loadPortfolio();
});
