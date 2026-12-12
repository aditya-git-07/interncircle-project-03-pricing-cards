
// Get Monthly and Yearly Buttons
const monthlyButton = document.getElementById("monthly");
const yearlyButton = document.getElementById("yearly");

// Get All Price and Billing Label Elements
const prices = document.querySelectorAll(".price");
const units = document.querySelectorAll(".unit");

// Function to Change Billing Period
function setPeriod(period) {

    // Update All Prices
    prices.forEach(function(price) {

        price.textContent = price.dataset[period];

    });

    // Update Billing Labels
    units.forEach(function(unit) {

        if (period === "monthly") {
            unit.textContent = "per month";
        } else {
            unit.textContent = "per year";
        }

    });

    // Update Active Button and Accessibility State
    monthlyButton.classList.toggle(
        "active",
        period === "monthly"
    );

    yearlyButton.classList.toggle(
        "active",
        period === "yearly"
    );

    monthlyButton.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyButton.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );
}


// Monthly Button Click Event
monthlyButton.addEventListener("click", function() {

    setPeriod("monthly");

});


// Yearly Button Click Event
yearlyButton.addEventListener("click", function() {

    setPeriod("yearly");

});


// Set Monthly Pricing as Default
setPeriod("monthly");
