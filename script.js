// 1. Ane otomatik nan footer
document.getElementById("ane").textContent = new Date().getFullYear();

// 2. Mode nwa
const bouton = document.getElementById("tem");

bouton.addEventListener("click", function () {
  document.body.classList.toggle("nwa");

  if (document.body.classList.contains("nwa")) {
    bouton.textContent = "☀️ Mode klè";
  } else {
    bouton.textContent = "🌙 Mode nwa";
  }
});

// 3. Validasyon fòm
const fom = document.querySelector("form");
const rezilta = document.getElementById("rezilta");

fom.addEventListener("submit", function (e) {
  e.preventDefault();

  const non = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const mesaj = document.getElementById("message").value.trim();

  if (non === "" || email === "" || mesaj === "") {
    rezilta.textContent = "Tanpri ranpli tout chan yo.";
    rezilta.style.color = "red";
    return;
  }

  rezilta.textContent = "Mèsi " + non + "! Mesaj ou voye.";
  rezilta.style.color = "green";
  fom.reset();
});
