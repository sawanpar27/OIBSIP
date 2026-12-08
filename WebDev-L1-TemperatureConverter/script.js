// elements
const converterForm = document.getElementById("converterForm");
const tempInput = document.getElementById("tempInput");
const errorMsg = document.getElementById("errorMsg");
const resetBtn = document.getElementById("resetBtn");
const statusBadge = document.getElementById("statusBadge");
const celsiusVal = document.getElementById("celsiusVal");
const fahrenheitVal = document.getElementById("fahrenheitVal");
const kelvinVal = document.getElementById("kelvinVal");
const formulaLine = document.getElementById("formulaLine");

// helpers
function getSelectedUnit() {
  const selected = document.querySelector('input[name="unit"]:checked');
  return selected ? selected.value : "C";
}

function setSelectedUnit(unit) {
  const radio = document.querySelector(`input[name="unit"][value="${unit}"]`);
  if (radio) {
    radio.checked = true;
  }
}

function formatNumber(value) {
  let rounded = Number(value.toFixed(2));
  if (rounded === 0) {
    rounded = 0;
  }
  return String(rounded);
}

function showError(message) {
  errorMsg.textContent = message;
  tempInput.classList.add("input-error");
}

function clearError() {
  errorMsg.textContent = "";
  tempInput.classList.remove("input-error");
}

function resetResults() {
  celsiusVal.textContent = "--";
  fahrenheitVal.textContent = "--";
  kelvinVal.textContent = "--";
  statusBadge.textContent = "Ready";
  statusBadge.className = "status-badge";
  formulaLine.textContent = "Enter a temperature above to view the conversion formula.";
}

function updateThermalStatus(celsius) {
  statusBadge.className = "status-badge";

  if (celsius <= 0) {
    statusBadge.textContent = "Freezing";
    statusBadge.classList.add("status-freezing");
  } else if (celsius <= 20) {
    statusBadge.textContent = "Mild";
    statusBadge.classList.add("status-mild");
  } else if (celsius <= 35) {
    statusBadge.textContent = "Warm";
    statusBadge.classList.add("status-warm");
  } else {
    statusBadge.textContent = "Hot";
    statusBadge.classList.add("status-hot");
  }
}

// validation
function validateInput(rawText, unit) {
  const trimmed = rawText.trim();

  if (trimmed === "") {
    return "Please enter a temperature value.";
  }

  const num = Number(trimmed);
  if (isNaN(num) || !isFinite(num)) {
    return "Please enter a valid numeric value (e.g., 37.5 or -10).";
  }

  if (unit === "C" && num < -273.15) {
    return "Temperature cannot be below absolute zero (-273.15°C).";
  } else if (unit === "F" && num < -459.67) {
    return "Temperature cannot be below absolute zero (-459.67°F).";
  } else if (unit === "K" && num < 0) {
    return "Temperature cannot be below absolute zero (0 K).";
  }

  return "";
}

// conversion
function convertTemperature() {
  const unit = getSelectedUnit();
  const error = validateInput(tempInput.value, unit);

  if (error !== "") {
    showError(error);
    resetResults();
    return;
  }

  clearError();

  const inputVal = Number(tempInput.value.trim());
  let celsius;
  let fahrenheit;
  let kelvin;

  if (unit === "C") {
    celsius = inputVal;
    fahrenheit = (celsius * 9) / 5 + 32;
    kelvin = celsius + 273.15;
  } else if (unit === "F") {
    fahrenheit = inputVal;
    celsius = ((fahrenheit - 32) * 5) / 9;
    kelvin = celsius + 273.15;
  } else {
    kelvin = inputVal;
    celsius = kelvin - 273.15;
    fahrenheit = (celsius * 9) / 5 + 32;
  }

  const cText = formatNumber(celsius);
  const fText = formatNumber(fahrenheit);
  const kText = formatNumber(kelvin);

  celsiusVal.textContent = `${cText}°C`;
  fahrenheitVal.textContent = `${fText}°F`;
  kelvinVal.textContent = `${kText} K`;

  updateThermalStatus(celsius);

  if (unit === "C") {
    formulaLine.textContent = `(${cText}°C × 9/5) + 32 = ${fText}°F  |  ${cText}°C + 273.15 = ${kText} K`;
  } else if (unit === "F") {
    formulaLine.textContent = `(${fText}°F − 32) × 5/9 = ${cText}°C  |  ${cText}°C + 273.15 = ${kText} K`;
  } else {
    formulaLine.textContent = `${kText} K − 273.15 = ${cText}°C  |  (${cText}°C × 9/5) + 32 = ${fText}°F`;
  }
}

// events
converterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  convertTemperature();
});

tempInput.addEventListener("input", function () {
  clearError();
});

resetBtn.addEventListener("click", function () {
  tempInput.value = "";
  setSelectedUnit("C");
  clearError();
  resetResults();
  tempInput.focus();
});
