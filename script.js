console.log("JS loaded");
const inputValue = document.getElementById("user-input");

// Handle number clicks
document.querySelectorAll(".numbers").forEach(function (item) {
  item.addEventListener("click", function (e) {
    if (inputValue.innerText === "NaN" || inputValue.innerText === "0") {
      inputValue.innerText = "";
    }

    inputValue.innerText += e.target.innerHTML.trim();
  });
});

// Handle operations (+, -, *, /, =, AC, DEL, %)
document.querySelectorAll(".operations").forEach(function (item) {
  item.addEventListener("click", function (e) {
    let current = inputValue.innerText;
    let lastValue = current.substring(current.length - 1);
    let operator = e.target.innerHTML;

    // Calculate result
    if (operator === "=") {
      if (!isNaN(lastValue)) {
        try {
          inputValue.innerText = eval(current);
        } catch {
          inputValue.innerText = "NaN";
        }
      }
    }

    // Clear all
    else if (operator === "AC") {
      inputValue.innerText = "0";
    }

    // Delete last character
    else if (operator === "DEL") {
      inputValue.innerText = current.substring(0, current.length - 1);

      if (inputValue.innerText.length === 0) {
        inputValue.innerText = "0";
      }
    }

    // Percentage (basic handling)
    else if (operator === "%") {
      if (!isNaN(current)) {
        inputValue.innerText = String(parseFloat(current) / 100);
      }
    }

    // Add operators (+, -, *, /)
    else {
      if (!isNaN(lastValue)) {
        inputValue.innerText += operator;
      }
    }
  });
});