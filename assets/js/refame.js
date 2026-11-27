/* ========================================================================
   REFAME SMM PANEL — STOREFRONT, LIVE CALCULATOR & PNG RECEIPT ENGINE
   ======================================================================== */

// 1. APNI DETAILS YAHAN UPDATE KAREIN
const REFAME_CONFIG = {
    brandName: "Refame",
    whatsappNumber: "923001234567", // Apna WhatsApp number international format mein likhein (bina + ke)
    usdToPkrRate: 278,              // 1 USD = PKR rate
    wallets: {
        EasyPaisa: {
            title: "Refame Digital",      // Apna EasyPaisa Account Title
            number: "0300-1234567"        // Apna EasyPaisa Account Number
        },
        SadaPay: {
            title: "Refame Digital",      // Apna SadaPay Account Title
            number: "0312-1234567"        // Apna SadaPay Account Number
        }
    }
};

// 2. SERVICES CATALOG (5 Platforms)
const REFAME_SERVICES = [
    // Instagram
    { id: "IG-101", platform: "Instagram", name: "Instagram Followers [Real & HQ • 30D Refill]", rateUsd: 1.20, min: 100, max: 50000, start: "0–15 Mins", badge: "Best Seller" },
    { id: "IG-102", platform: "Instagram", name: "Instagram Followers [Non-Drop VIP • Lifetime Refill]", rateUsd: 2.40, min: 100, max: 100000, start: "0–30 Mins", badge: "VIP Refill" },
    { id: "IG-103", platform: "Instagram", name: "Instagram Post / Reel Likes [Instant • HQ]", rateUsd: 0.25, min: 50, max: 50000, start: "Instant", badge: "Fast" },
    { id: "IG-104", platform: "Instagram", name: "Instagram Reels / Video Views [Super Fast]", rateUsd: 0.08, min: 500, max: 1000000, start: "Instant", badge: "Cheapest" },
    { id: "IG-105", platform: "Instagram", name: "Instagram Custom Comments [Real Profiles]", rateUsd: 4.50, min: 20, max: 5000, start: "15–45 Mins", badge: "HQ" },

    // Facebook
    { id: "FB-201", platform: "Facebook", name: "Facebook Page Likes + Followers [30D Refill]", rateUsd: 1.80, min: 100, max: 50000, start: "0–30 Mins", badge: "Popular" },
    { id: "FB-202", platform: "Facebook", name: "Facebook Profile Followers [HQ • Fast]", rateUsd: 1.40, min: 100, max: 50000, start: "0–20 Mins", badge: "Stable" },
    { id: "FB-203", platform: "Facebook", name: "Facebook Post / Photo Likes [Instant]", rateUsd: 0.45, min: 50, max: 25000, start: "Instant", badge: "Fast" },
    { id: "FB-204", platform: "Facebook", name: "Facebook Video / Reels Views [Monetization Safe]", rateUsd: 0.18, min: 500, max: 500000, start: "0–15 Mins", badge: "Creator" },

    // YouTube
    { id: "YT-301", platform: "YouTube", name: "YouTube Subscribers [Non-Drop • 30D Refill]", rateUsd: 8.50, min: 50, max: 10000, start: "1–3 Hours", badge: "Non-Drop" },
    { id: "YT-302", platform: "YouTube", name: "YouTube High-Retention Views [30D Refill]", rateUsd: 1.65, min: 200, max: 250000, start: "0–30 Mins", badge: "High Retention" },
    { id: "YT-303", platform: "YouTube", name: "YouTube Shorts Views [Instant Boost]", rateUsd: 0.95, min: 500, max: 500000, start: "Instant", badge: "Fast" },
    { id: "YT-304", platform: "YouTube", name: "YouTube Video Likes [HQ • Non-Drop]", rateUsd: 1.10, min: 50, max: 25000, start: "0–15 Mins", badge: "Stable" },
    { id: "YT-305", platform: "YouTube", name: "YouTube 4000 Hours Watchtime [Monetization Pack]", rateUsd: 18.00, min: 500, max: 4000, start: "2–6 Hours", badge: "Monetize" },

    // TikTok
    { id: "TT-401", platform: "TikTok", name: "TikTok Followers [Real & Active • 30D Refill]", rateUsd: 1.90, min: 100, max: 50000, start: "0–20 Mins", badge: "Trending" },
    { id: "TT-402", platform: "TikTok", name: "TikTok Video Views [Viral Instant]", rateUsd: 0.05, min: 1000, max: 2000000, start: "Instant", badge: "Lowest Rate" },
    { id: "TT-403", platform: "TikTok", name: "TikTok Video Likes [Fast & Stable]", rateUsd: 0.35, min: 100, max: 100000, start: "Instant", badge: "Fast" },
    { id: "TT-404", platform: "TikTok", name: "TikTok Shares & Saves [ForYou Algorithm Boost]", rateUsd: 0.40, min: 100, max: 100000, start: "0–10 Mins", badge: "FYP Boost" },

    // X (Twitter)
    { id: "TW-501", platform: "X", name: "X (Twitter) Followers [HQ Profiles • 30D Refill]", rateUsd: 3.20, min: 100, max: 25000, start: "0–30 Mins", badge: "HQ" },
    { id: "TW-502", platform: "X", name: "X (Twitter) Post Likes [Instant]", rateUsd: 0.85, min: 50, max: 20000, start: "Instant", badge: "Fast" },
    { id: "TW-503", platform: "X", name: "X (Twitter) Reposts / Retweets [Fast]", rateUsd: 0.95, min: 50, max: 20000, start: "0–15 Mins", badge: "Stable" },
    { id: "TW-504", platform: "X", name: "X (Twitter) Tweet Views / Impressions", rateUsd: 0.12, min: 500, max: 500000, start: "Instant", badge: "Instant" }
];

const PLATFORMS_META = [
    { key: "Instagram", label: "Instagram", icon: "bi-instagram" },
    { key: "Facebook", label: "Facebook", icon: "bi-facebook" },
    { key: "YouTube", label: "YouTube", icon: "bi-youtube" },
    { key: "TikTok", label: "TikTok", icon: "bi-tiktok" },
    { key: "X", label: "X (Twitter)", icon: "bi-twitter-x" }
];

// 3. STATE
let state = {
    currency: "PKR", // "PKR" or "USD"
    selectedPlatform: "Instagram",
    selectedServiceId: "IG-101",
    tablePlatformFilter: "ALL",
    searchQuery: "",
    latestReceiptDataUrl: "",
    latestOrder: null
};

// 4. CURRENCY HELPERS
function formatMoney(usdAmount, currency = state.currency) {
    if (currency === "PKR") {
        const pkr = Math.round(usdAmount * REFAME_CONFIG.usdToPkrRate);
        return `Rs. ${pkr.toLocaleString("en-US")}`;
    }
    return `$${usdAmount.toFixed(usdAmount < 1 ? 3 : 2)}`;
}

function getSelectedService() {
    return REFAME_SERVICES.find(s => s.id === state.selectedServiceId) || REFAME_SERVICES[0];
}

// 5. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    // Support WhatsApp link
    const waSupportBtn = document.getElementById("sidebar-whatsapp-btn");
    if (waSupportBtn) {
        const msg = encodeURIComponent("Assalam-o-Alaikum Refame Team! I need help placing an SMM order.");
        waSupportBtn.href = `https://wa.me/${REFAME_CONFIG.whatsappNumber}?text=${msg}`;
    }

    renderPlatformCards();
    populateServiceDropdown();
    updateCalculatorUI();
    renderServicesTable();
    renderSavedOrders();
    bindEvents();
});

// 6. RENDER 5 PLATFORM CARDS
function renderPlatformCards() {
    const container = document.getElementById("platform-cards-container");
    if (!container) return;

    container.innerHTML = PLATFORMS_META.map(p => {
        const count = REFAME_SERVICES.filter(s => s.platform === p.key).length;
        const isActive = state.selectedPlatform === p.key ? "active" : "";
        return `
            <button type="button" class="platform-card-btn ${isActive}" data-platform="${p.key}">
                <div class="platform-icon-box">
                    <i class="bi ${p.icon}"></i>
                </div>
                <div class="platform-name">${p.label}</div>
                <div class="platform-count">${count} Packages</div>
            </button>
        `;
    }).join("");
}

// 7. POPULATE SERVICE DROPDOWN FOR SELECTED PLATFORM
function populateServiceDropdown() {
    const select = document.getElementById("service-select");
    if (!select) return;

    const filtered = REFAME_SERVICES.filter(s => s.platform === state.selectedPlatform);
    if (!filtered.some(s => s.id === state.selectedServiceId)) {
        state.selectedServiceId = filtered[0].id;
    }

    select.innerHTML = filtered.map(s => {
        const rateStr = formatMoney(s.rateUsd);
        return `<option value="${s.id}" ${s.id === state.selectedServiceId ? "selected" : ""}>
            [${s.id}] ${s.name} — ${rateStr} / 1K
        </option>`;
    }).join("");
}

// 8. UPDATE LIVE CALCULATOR & SUMMARY
function updateCalculatorUI() {
    const service = getSelectedService();
    const qtyInput = document.getElementById("order-quantity");
    let qty = parseInt(qtyInput.value, 10) || 0;

    // Update top starting rate card
    const minRateUsd = Math.min(...REFAME_SERVICES.map(s => s.rateUsd));
    document.getElementById("stat-starting-rate").textContent = formatMoney(minRateUsd);

    // Update platform badge & specs
    document.getElementById("calc-platform-badge").textContent = service.platform;
    document.getElementById("spec-title").textContent = `${service.name} (${service.id})`;
    document.getElementById("spec-details").innerHTML = `
        <span><i class="bi bi-cash-coin me-1"></i>Rate: <strong>${formatMoney(service.rateUsd)} / 1K</strong></span>
        <span><i class="bi bi-lightning-fill me-1"></i>Start: <strong>${service.start}</strong></span>
        <span><i class="bi bi-arrow-repeat me-1"></i>Tag: <strong>${service.badge}</strong></span>
    `;
    document.getElementById("qty-limits-label").textContent =
        `Min: ${service.min.toLocaleString()} • Max: ${service.max.toLocaleString()}`;

    // Calculate totals
    const totalUsd = (qty / 1000) * service.rateUsd;
    const primaryStr = formatMoney(totalUsd, state.currency);
    const secondaryStr = state.currency === "PKR"
        ? `≈ $${totalUsd.toFixed(2)} USD`
        : `≈ ${formatMoney(totalUsd, "PKR")} PKR`;

    document.getElementById("calc-total-primary").textContent = primaryStr;
    document.getElementById("calc-total-secondary").textContent = secondaryStr;

    // Update Live Summary card
    document.getElementById("summary-platform").textContent = service.platform;
    document.getElementById("summary-service").textContent = service.name;
    document.getElementById("summary-rate").textContent = `${formatMoney(service.rateUsd)} / 1K`;
    document.getElementById("summary-qty").textContent = qty.toLocaleString();
    document.getElementById("summary-total").textContent = primaryStr;

    // Highlight active quick pill
    document.querySelectorAll(".btn-qty-pill").forEach(btn => {
        btn.classList.toggle("active", parseInt(btn.dataset.qty, 10) === qty);
    });
}

// 9. RENDER SERVICES PRICE TABLE
function renderServicesTable() {
    const tbody = document.getElementById("services-table-body");
    const countInfo = document.getElementById("table-count-info");
    if (!tbody) return;

    const q = state.searchQuery.trim().toLowerCase();
    const list = REFAME_SERVICES.filter(s => {
        const matchPlatform = state.tablePlatformFilter === "ALL" || s.platform === state.tablePlatformFilter;
        const matchSearch = !q ||
            s.name.toLowerCase().includes(q) ||
            s.platform.toLowerCase().includes(q) ||
            s.id.toLowerCase().includes(q);
        return matchPlatform && matchSearch;
    });

    if (list.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center py-4 text-muted-green">
                    No services matched your search. Try another keyword or platform.
                </td>
            </tr>
        `;
        countInfo.textContent = "Showing 0 services";
        return;
    }

    const iconMap = {
        Instagram: "bi-instagram",
        Facebook: "bi-facebook",
        YouTube: "bi-youtube",
        TikTok: "bi-tiktok",
        X: "bi-twitter-x"
    };

    tbody.innerHTML = list.map(s => `
        <tr>
            <td class="table-order-id">#${s.id}</td>
            <td>
                <span class="d-inline-flex align-items-center gap-2 fw-bold">
                    <i class="bi ${iconMap[s.platform]}"></i> ${s.platform}
                </span>
            </td>
            <td>
                <div class="table-product-name">${s.name}</div>
                <span class="badge-table success mt-1">${s.badge}</span>
            </td>
            <td class="table-amount">${formatMoney(s.rateUsd)}</td>
            <td class="text-muted-green">${s.min.toLocaleString()} – ${s.max.toLocaleString()}</td>
            <td>${s.start}</td>
            <td class="text-center">
                <button type="button" class="btn-custom btn-custom-sm btn-custom-primary btn-select-service"
                    data-id="${s.id}" data-platform="${s.platform}">
                    Order
                </button>
            </td>
        </tr>
    `).join("");

    countInfo.textContent = `Showing ${list.length} of ${REFAME_SERVICES.length} services`;
}

// 10. VALIDATE FORM & OPEN CHECKOUT MODAL
function validateOrderForm() {
    const service = getSelectedService();
    const linkInput = document.getElementById("target-link");
    const qtyInput = document.getElementById("order-quantity");
    const linkError = document.getElementById("link-error");
    const qtyError = document.getElementById("qty-error");

    const linkVal = linkInput.value.trim();
    const qtyVal = parseInt(qtyInput.value, 10) || 0;

    let valid = true;

    if (linkVal.length < 3) {
        linkInput.classList.add("is-invalid-custom");
        linkError.classList.remove("d-none");
        valid = false;
    } else {
        linkInput.classList.remove("is-invalid-custom");
        linkError.classList.add("d-none");
    }

    if (qtyVal < service.min || qtyVal > service.max) {
        qtyInput.classList.add("is-invalid-custom");
        qtyError.textContent = `Please enter a quantity between ${service.min.toLocaleString()} and ${service.max.toLocaleString()}.`;
        qtyError.classList.remove("d-none");
        valid = false;
    } else {
        qtyInput.classList.remove("is-invalid-custom");
        qtyError.classList.add("d-none");
    }

    return valid;
}

function openCheckoutModal() {
    const service = getSelectedService();
    const qty = parseInt(document.getElementById("order-quantity").value, 10);
    const totalUsd = (qty / 1000) * service.rateUsd;

    document.getElementById("modal-recap-service").textContent = `${service.platform} — ${service.name}`;
    document.getElementById("modal-recap-meta").textContent =
        `Qty: ${qty.toLocaleString()} • Total: ${formatMoney(totalUsd, "PKR")} (${formatMoney(totalUsd, "USD")})`;

    // Reset modal to step 1
    document.getElementById("checkout-step-payment").classList.remove("d-none");
    document.getElementById("checkout-step-receipt").classList.add("d-none");
    updateWalletDisplay();

    const modal = new bootstrap.Modal(document.getElementById("checkoutModal"));
    modal.show();
}

function updateWalletDisplay() {
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const walletBox = document.getElementById("wallet-details-box");
    const waNote = document.getElementById("whatsapp-pay-note");

    document.querySelectorAll(".payment-method-card").forEach(card => {
        const radio = card.querySelector('input[type="radio"]');
        card.classList.toggle("selected", radio.checked);
    });

    if (selectedMethod === "Pay on WhatsApp Chat") {
        walletBox.classList.add("d-none");
        waNote.classList.remove("d-none");
    } else {
        waNote.classList.add("d-none");
        walletBox.classList.remove("d-none");
        const wallet = REFAME_CONFIG.wallets[selectedMethod];
        document.getElementById("wallet-provider-label").textContent = `${selectedMethod} Account`;
        document.getElementById("wallet-account-title").textContent = wallet.title;
        document.getElementById("wallet-account-number").textContent = wallet.number;
    }
}

// 11. GENERATE PNG RECEIPT VIA HTML5 CANVAS
function generateOrderReceipt() {
    const service = getSelectedService();
    const link = document.getElementById("target-link").value.trim();
    const qty = parseInt(document.getElementById("order-quantity").value, 10);
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const trxId = document.getElementById("payment-trx-id").value.trim() || "To be shared on WhatsApp";

    const totalUsd = (qty / 1000) * service.rateUsd;
    const totalPkrStr = formatMoney(totalUsd, "PKR");
    const totalUsdStr = formatMoney(totalUsd, "USD");

    const now = new Date();
    const orderId = `RF-${now.getFullYear().toString().slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const dateStr = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) +
        " • " + now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    const orderObj = {
        orderId,
        dateStr,
        platform: service.platform,
        serviceId: service.id,
        serviceName: service.name,
        link,
        qty,
        totalPkrStr,
        totalUsdStr,
        paymentMethod,
        trxId
    };

    state.latestOrder = orderObj;
    const dataUrl = drawReceiptCanvas(orderObj);
    state.latestReceiptDataUrl = dataUrl;

    // Show preview
    document.getElementById("receipt-png-preview").src = dataUrl;
    document.getElementById("checkout-step-payment").classList.add("d-none");
    document.getElementById("checkout-step-receipt").classList.remove("d-none");

    // Configure WhatsApp message link
    const waText = [
        `*NEW ORDER — ${REFAME_CONFIG.brandName.toUpperCase()}*`,
        `Order ID: *${orderId}*`,
        `Platform: *${service.platform}*`,
        `Service: ${service.name} (${service.id})`,
        `Link: ${link}`,
        `Quantity: *${qty.toLocaleString()}*`,
        `Total: *${totalPkrStr}* (${totalUsdStr})`,
        `Payment: *${paymentMethod}*`,
        `Ref / Sender: ${trxId}`,
        ``,
        `_(Attaching my PNG order receipt below)_`
    ].join("\n");

    document.getElementById("btn-send-whatsapp").href =
        `https://wa.me/${REFAME_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;

    // Save to localStorage
    saveOrderLocally(orderObj);
}

function drawReceiptCanvas(order) {
    const canvas = document.getElementById("receipt-canvas");
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    // Background
    ctx.fillStyle = "#F4F6F5";
    ctx.fillRect(0, 0, W, H);

    // Outer white card
    ctx.fillStyle = "#FFFFFF";
    roundRectPath(ctx, 36, 36, W - 72, H - 72, 28);
    ctx.fill();

    // Top Forest Dark Header
    ctx.fillStyle = "#051C12";
    roundRectPath(ctx, 36, 36, W - 72, 185, 28);
    ctx.fill();
    ctx.fillRect(36, 175, W - 72, 46); // Flatten bottom corners of header

    // Brand Title in Header
    ctx.fillStyle = "#B4F105";
    ctx.font = "800 34px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("✱ REFAME", 74, 108);

    ctx.fillStyle = "#879A91";
    ctx.font = "600 17px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("OFFICIAL SMM ORDER RECEIPT", 74, 140);

    // Order ID Badge on Right of Header
    ctx.fillStyle = "rgba(180, 241, 5, 0.16)";
    roundRectPath(ctx, W - 265, 76, 192, 44, 22);
    ctx.fill();
    ctx.fillStyle = "#B4F105";
    ctx.font = "700 18px monospace";
    ctx.fillText(order.orderId, W - 242, 104);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "500 15px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(order.dateStr, W - 265, 146);

    // Receipt Rows
    const rows = [
        { label: "PLATFORM", value: order.platform },
        { label: "SERVICE PACKAGE", value: `${order.serviceName} (${order.serviceId})` },
        { label: "TARGET LINK", value: order.link },
        { label: "QUANTITY", value: order.qty.toLocaleString() },
        { label: "PAYMENT METHOD", value: order.paymentMethod },
        { label: "SENDER / TRX REF", value: order.trxId }
    ];

    let y = 278;
    rows.forEach((row) => {
        ctx.fillStyle = "#6C7E75";
        ctx.font = "700 14px 'Plus Jakarta Sans', sans-serif";
        ctx.fillText(row.label, 74, y);

        ctx.fillStyle = "#0B130F";
        ctx.font = "700 19px 'Plus Jakarta Sans', sans-serif";
        const clipped = truncateText(ctx, row.value, W - 150);
        ctx.fillText(clipped, 74, y + 28);

        // Subtle divider
        ctx.strokeStyle = "#E9EFEF";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(74, y + 48);
        ctx.lineTo(W - 74, y + 48);
        ctx.stroke();

        y += 76;
    });

    // Total Highlight Box
    ctx.fillStyle = "#072F1F";
    roundRectPath(ctx, 74, y + 6, W - 148, 102, 20);
    ctx.fill();

    ctx.fillStyle = "#879A91";
    ctx.font = "700 15px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("TOTAL PAYABLE", 102, y + 44);

    ctx.fillStyle = "#B4F105";
    ctx.font = "800 34px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${order.totalPkrStr}  (${order.totalUsdStr})`, 102, y + 84);

    // Footer Note
    ctx.fillStyle = "#6C7E75";
    ctx.font = "600 15px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Share this PNG receipt on WhatsApp for instant order activation.", 74, H - 64);

    return canvas.toDataURL("image/png");
}

function roundRectPath(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

function truncateText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    let trimmed = text;
    while (trimmed.length > 0 && ctx.measureText(trimmed + "...").width > maxWidth) {
        trimmed = trimmed.slice(0, -1);
    }
    return trimmed + "...";
}

// 12. LOCAL RECEIPT HISTORY
function saveOrderLocally(order) {
    const existing = JSON.parse(localStorage.getItem("refame_orders") || "[]");
    existing.unshift(order);
    localStorage.setItem("refame_orders", JSON.stringify(existing.slice(0, 15)));
    renderSavedOrders();
}

function renderSavedOrders() {
    const orders = JSON.parse(localStorage.getItem("refame_orders") || "[]");
    const countBadge = document.getElementById("sidebar-order-count");
    const dot = document.getElementById("navbar-orders-dot");
    const container = document.getElementById("saved-orders-container");

    if (countBadge) countBadge.textContent = orders.length;
    if (dot) dot.classList.toggle("d-none", orders.length === 0);
    if (!container) return;

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="text-center py-4">
                <i class="bi bi-receipt text-muted-green" style="font-size:2.5rem;opacity:0.4;"></i>
                <p class="text-muted-green mt-2 mb-0">No receipts generated yet. Place your first order above!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="custom-list">
            ${orders.map((o, idx) => `
                <div class="transaction-item flex-wrap gap-2">
                    <div class="transaction-info">
                        <div class="transaction-name">${o.orderId} • ${o.platform} (${o.qty.toLocaleString()})</div>
                        <div class="transaction-date">${o.serviceName} • ${o.dateStr}</div>
                    </div>
                    <div class="d-flex align-items-center gap-2">
                        <span class="fw-bold text-main me-2">${o.totalPkrStr}</span>
                        <button type="button" class="btn-custom btn-custom-sm btn-custom-primary btn-redownload-receipt"
                            data-index="${idx}">
                            <i class="bi bi-download"></i> PNG
                        </button>
                    </div>
                </div>
            `).join("")}
        </div>
    `;
}

// 13. EVENT BINDINGS
function bindEvents() {
    // Currency Switcher (PKR / USD)
    document.querySelectorAll(".btn-currency").forEach(btn => {
        btn.addEventListener("click", () => {
            state.currency = btn.dataset.currency;
            document.querySelectorAll(".btn-currency").forEach(b => b.classList.toggle("active", b === btn));
            populateServiceDropdown();
            updateCalculatorUI();
            renderServicesTable();
        });
    });

    // Platform Card Click
    document.getElementById("platform-cards-container").addEventListener("click", (e) => {
        const btn = e.target.closest(".platform-card-btn");
        if (!btn) return;
        selectPlatform(btn.dataset.platform);
    });

    // Sidebar Platform Links
    document.querySelectorAll(".sidebar-platform-link").forEach(link => {
        link.addEventListener("click", () => {
            selectPlatform(link.dataset.platform);
            // Close mobile sidebar if open
            document.querySelector(".sidebar-wrapper")?.classList.remove("show");
            document.querySelector(".sidebar-overlay")?.classList.remove("show");
        });
    });

    // Service Dropdown Change
    document.getElementById("service-select").addEventListener("change", (e) => {
        state.selectedServiceId = e.target.value;
        updateCalculatorUI();
    });

    // Quantity Input & Quick Pills
    document.getElementById("order-quantity").addEventListener("input", updateCalculatorUI);
    document.getElementById("quick-qty-pills").addEventListener("click", (e) => {
        const pill = e.target.closest(".btn-qty-pill");
        if (!pill) return;
        document.getElementById("order-quantity").value = pill.dataset.qty;
        updateCalculatorUI();
    });

    // Form Submit -> Open Checkout Modal
    document.getElementById("orderCalculatorForm").addEventListener("submit", (e) => {
        e.preventDefault();
        if (validateOrderForm()) {
            openCheckoutModal();
        }
    });

    // Table Row "Order" Button -> Load into Calculator & Scroll Up
    document.getElementById("services-table-body").addEventListener("click", (e) => {
        const btn = e.target.closest(".btn-select-service");
        if (!btn) return;
        state.selectedPlatform = btn.dataset.platform;
        state.selectedServiceId = btn.dataset.id;
        renderPlatformCards();
        populateServiceDropdown();
        updateCalculatorUI();
        document.getElementById("order-section").scrollIntoView({ behavior: "smooth" });
        document.getElementById("target-link").focus();
    });

    // Table Platform Filter & Search Inputs
    document.getElementById("table-platform-filter").addEventListener("change", (e) => {
        state.tablePlatformFilter = e.target.value;
        renderServicesTable();
    });

    document.getElementById("table-service-search").addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderServicesTable();
    });

    document.getElementById("navbar-service-search").addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        document.getElementById("table-service-search").value = e.target.value;
        renderServicesTable();
    });

    // Checkout Payment Radio Switch
    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener("change", updateWalletDisplay);
    });

    // Copy Wallet Number Button
    document.getElementById("btn-copy-account").addEventListener("click", () => {
        const num = document.getElementById("wallet-account-number").textContent.trim();
        navigator.clipboard?.writeText(num);
        const label = document.getElementById("copy-btn-text");
        label.textContent = "Copied!";
        setTimeout(() => { label.textContent = "Copy Number"; }, 1800);
    });

    // Generate Receipt Button
    document.getElementById("btn-generate-receipt").addEventListener("click", generateOrderReceipt);

    // Back to Payment Method Button
    document.getElementById("btn-back-to-payment").addEventListener("click", () => {
        document.getElementById("checkout-step-receipt").classList.add("d-none");
        document.getElementById("checkout-step-payment").classList.remove("d-none");
    });

    // Download PNG Button
    document.getElementById("btn-download-png").addEventListener("click", () => {
        if (!state.latestReceiptDataUrl || !state.latestOrder) return;
        const a = document.createElement("a");
        a.href = state.latestReceiptDataUrl;
        a.download = `Refame-Receipt-${state.latestOrder.orderId}.png`;
        a.click();
    });

    // Re-download from Saved Orders Modal
    document.getElementById("saved-orders-container").addEventListener("click", (e) => {
        const btn = e.target.closest(".btn-redownload-receipt");
        if (!btn) return;
        const orders = JSON.parse(localStorage.getItem("refame_orders") || "[]");
        const order = orders[parseInt(btn.dataset.index, 10)];
        if (!order) return;
        const url = drawReceiptCanvas(order);
        const a = document.createElement("a");
        a.href = url;
        a.download = `Refame-Receipt-${order.orderId}.png`;
        a.click();
    });
}

function selectPlatform(platform) {
    state.selectedPlatform = platform;
    state.tablePlatformFilter = platform;
    document.getElementById("table-platform-filter").value = platform;
    renderPlatformCards();
    populateServiceDropdown();
    updateCalculatorUI();
    renderServicesTable();
}