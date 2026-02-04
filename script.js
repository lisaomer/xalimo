// Xaddid: kaliya xarfo + space
function allowLettersOnly(input) {
  input.value = input.value.replace(/[^A-Za-z\s]/g, "");
}

// Marka submit la riixo
function submitName() {
  const name = document.getElementById("nameInput").value.trim();
  const message = document.getElementById("message");

  if (name === "") {
    message.textContent = "❌ Fadlan geli magac";
    message.style.color = "red";
    return;
  }

  if (name.length < 3) {
    message.textContent = "❌ Magacu waa inuu noqdaa ugu yaraan 3 xaraf";
    message.style.color = "red";
    return;
  }

  message.textContent = "✅ Ku soo dhawoow, " + name;
  message.style.color = "green";
}