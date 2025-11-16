// ======================================
//      TRADE LOGIC + POPUP
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // NÚT + INPUT TRÊN GIAO DIỆN
    const qtyInput = document.getElementById("quantity-input");
    const buyBtn = document.getElementById("buy-btn");
    const sellBtn = document.getElementById("sell-btn");
    const msgBox = document.getElementById("trade-message");

    // MODAL ELEMENTS
    const modal = document.getElementById("trade-modal");
    const modalQty = document.getElementById("modal-qty");
    const modalPrice = document.getElementById("modal-price");
    const modalTitle = document.getElementById("modal-title");
    const modalConfirm = document.getElementById("modal-confirm");
    const modalCancel = document.getElementById("modal-cancel");

    let currentSide = null; // "buy" / "sell"
    let currentPrice = null;

    // Load ngay khi vào trang
    loadPortfolio();
    loadHistory();


    // ===========================
    //     MỞ POPUP BUY
    // ===========================
    buyBtn.addEventListener("click", async () => {
        openTradeModal("buy");
    });

    // ===========================
    //     MỞ POPUP SELL
    // ===========================
    sellBtn.addEventListener("click", async () => {
        openTradeModal("sell");
    });


    // ==================================
    //     HÀM MỞ POPUP GIAO DỊCH
    // ==================================
    async function openTradeModal(side) {
        currentSide = side;

        // Lấy giá vàng hiện tại
        const priceRes = await fetch("/api/gold/price");
        const priceData = await priceRes.json();
        currentPrice = priceData.gold_price;

        modalQty.value = qtyInput.value; // copy qty
        modalPrice.textContent = currentPrice.toLocaleString("vi-VN") + " VND";

        modalTitle.textContent = (side === "buy" ? "Xác Nhận MUA" : "Xác Nhận BÁN");

        modal.classList.remove("hidden");
    }


    // ==================================
    //     XÁC NHẬN GIAO DỊCH
    // ==================================
    modalConfirm.addEventListener("click", async () => {
        const qty = Number(modalQty.value);

        const payload = {
            side: currentSide,
            quantity: qty
        };

        const res = await fetch("/api/trade/execute", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        console.log("TRADE RESULT:", data);

        if (data.error) {
            msgBox.textContent = data.error;
            msgBox.classList.add("text-red-400");
            closeModal();
            return;
        }

        msgBox.textContent = (currentSide === "buy" ? "Mua thành công!" : "Bán thành công!");
        msgBox.classList.add("text-green-400");

        closeModal();
        loadPortfolio();
        loadHistory();
    });


    // ==================================
    //     ĐÓNG POPUP
    // ==================================
    modalCancel.addEventListener("click", closeModal);

    function closeModal() {
        modal.classList.add("hidden");
    }

});


// ============= LOAD PORTFOLIO ==============
async function loadPortfolio() {
    const res = await fetch("/api/trade/portfolio");
    const data = await res.json();

    document.getElementById("position-quantity").textContent = data.position_qty;
    document.getElementById("avg-buy-price").textContent = data.avg_cost ?? 0;
    document.getElementById("realized-pnl").textContent = data.realized_pnl + " VND";
    document.getElementById("unrealized-pnl").textContent = data.unrealized_pnl + " VND";
    document.getElementById("total-pnl").textContent =
        (data.realized_pnl + (data.unrealized_pnl ?? 0)) + " VND";
}


// ============= LOAD HISTORY ==============
async function loadHistory() {
    const res = await fetch("/api/trade/history");
    const trades = await res.json();

    const box = document.getElementById("transactions-list");
    box.innerHTML = "";

    if (trades.length === 0) {
        box.innerHTML = `<p class="text-gray-500 text-center pt-8">Không có giao dịch nào.</p>`;
        return;
    }

    trades.forEach(t => {
        const color = t.side === "buy" ? "text-green-400" : "text-red-400";
        const line = `
            <div class="p-3 border border-gray-700 rounded-lg">
                <p class="font-bold ${color}">${t.side.toUpperCase()} — ${t.quantity} chỉ</p>
                <p>Giá: ${t.price.toLocaleString("vi-VN")} VND</p>
                <p class="text-xs text-gray-400">${t.timestamp}</p>
            </div>
        `;
        box.innerHTML += line;
    });
}
