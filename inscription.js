document.getElementById("formInscription").addEventListener("submit", function (e) {
  e.preventDefault();
  let erreurs = "";

  const nom = document.getElementById("nom").value.trim();
  const prenom = document.getElementById("prenom").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const nationalite = document.getElementById("nationalite").value;
  const civilites = document.getElementsByName("civilite");
  const sports = document.querySelectorAll(".sport:checked");

  // Nom / prénom
  if (nom === "" || prenom === "") {
    erreurs += "Nom et prénom obligatoires.<br>";
  }

  // Civilité
  let civiliteOK = false;
  for (let c of civilites) {
    if (c.checked) civiliteOK = true;
  }
  if (!civiliteOK) erreurs += "Civilité obligatoire.<br>";

  // Nationalité
  if (nationalite === "") erreurs += "Choisissez une nationalité.<br>";

  // Email
  if (!email.includes("@") || email.startsWith("@") || !email.includes(".")) {
    erreurs += "Email invalide.<br>";
  }

  // Mot de passe
  let min = false, maj = false, num = false, spec = false;
  const speciaux = "!@#$%";

  for (let c of password) {
    if (c >= "a" && c <= "z") min = true;
    else if (c >= "A" && c <= "Z") maj = true;
    else if (c >= "0" && c <= "9") num = true;
    else if (speciaux.includes(c)) spec = true;
  }

  if (password.length < 8 || !min || !maj || !num || !spec) {
    erreurs += "Mot de passe non sécurisé.<br>";
  }

  if (password !== confirm) {
    erreurs += "Les mots de passe ne correspondent pas.<br>";
  }

  // Sports
  if (sports.length < 2) {
    erreurs += "Choisissez au moins 2 sports.<br>";
  }

  document.getElementById("message").innerHTML = erreurs;

  if (erreurs === "") {
    alert("Inscription validée !");
  }
});
