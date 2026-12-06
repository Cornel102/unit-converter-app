function convertTemperature() {
  const rawValue = document.getElementById("celsius-input").value.trim();
  const outputField = document.getElementById("fahrenheit-output");
  const celsius = Number.parseFloat(rawValue);

  if (rawValue === "" || Number.isNaN(celsius)) {
    outputField.value = "";
    return;
  }

  outputField.value = ((celsius * 9) / 5 + 32).toFixed(2);
}

function resetTemperature() {
  document.getElementById("celsius-input").value = "";
  document.getElementById("fahrenheit-output").value = "";
}

function convertWeight() {
  const rawValue = document.getElementById("kg-input").value.trim();
  const outputField = document.getElementById("lb-output");
  const kilograms = Number.parseFloat(rawValue);

  if (rawValue === "" || Number.isNaN(kilograms)) {
    outputField.value = "";
    return;
  }

  outputField.value = (kilograms * 2.20462).toFixed(2);
}

function resetWeight() {
  document.getElementById("kg-input").value = "";
  document.getElementById("lb-output").value = "";
}

function convertDistance() {
  const rawValue = document.getElementById("km-input").value.trim();
  const outputField = document.getElementById("mi-output");
  const kilometers = Number.parseFloat(rawValue);

  if (rawValue === "" || Number.isNaN(kilometers)) {
    outputField.value = "";
    return;
  }

  outputField.value = (kilometers * 0.621371).toFixed(2);
}

function resetDistance() {
  document.getElementById("km-input").value = "";
  document.getElementById("mi-output").value = "";
}