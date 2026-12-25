// ---------- 1. Elements ko pakdo ----------
const amountInput = document.getElementById("monthly-amount");
const rateInput = document.getElementById("return-rate");
const yearsInput = document.getElementById("years");
const calcBtn = document.getElementById("calc-btn");
const errorMsg = document.getElementById("error-msg");

const investedOut = document.getElementById("invested-out");
const gainOut = document.getElementById("gain-out");
const totalOut = document.getElementById("total-out");

// ---------- 2. Helper: number ko Indian format me dikhao ----------
// 1161695 -> ₹11,61,695
function formatINR(num) {
    return "₹" + Math.round(num).toLocaleString("en-IN");
}

// ---------- 3. Result reset karne ka function ----------
function clearResult() {
    investedOut.textContent = "₹_ _ _";
    gainOut.textContent = "₹_ _ _";
    totalOut.textContent = "₹_ _ _";
}

// ---------- 4. Main calculation ----------
function calculateSIP() {
    const monthly = Number(amountInput.value);
    const annualRate = Number(rateInput.value);
    const years = Number(yearsInput.value);

    // Validation: galat ya khali input pakdo
    if (
        amountInput.value === "" || rateInput.value === "" || yearsInput.value === "" ||
        isNaN(monthly) || isNaN(annualRate) || isNaN(years)
    ) {
        errorMsg.textContent = "Please fill all three fields with numbers.";
        clearResult();
        return;
    }
    if (monthly <= 0 || years <= 0 || annualRate < 0) {
        errorMsg.textContent = "Amount and years must be more than 0, and return cannot be negative.";
        clearResult();
        return;
    }

    errorMsg.textContent = "";

    const monthlyRate = annualRate / 12 / 100; // i
    const months = years * 12;                 // n

    let futureValue;
    if (monthlyRate === 0) {
        // 0% return: paisa sirf jama hota hai
        futureValue = monthly * months;
    } else {
        // FV = P x [((1+i)^n - 1) / i] x (1+i)
        futureValue = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    }

    const invested = monthly * months;
    const gain = futureValue - invested;

    investedOut.textContent = formatINR(invested);
    gainOut.textContent = formatINR(gain);
    totalOut.textContent = formatINR(futureValue);
}

// ---------- 5. Button click par chalao ----------
calcBtn.addEventListener("click", calculateSIP);

// Enter dabane par bhi calculate ho
[amountInput, rateInput, yearsInput].forEach(function (input) {
    input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") calculateSIP();
    });
});
