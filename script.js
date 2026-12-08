// Denne funksjonen skjuler alle sidene og viser bare den vi vil ha
function visSide(navn) {
  document.getElementById("start").style.display = "none";
  document.getElementById("logginn").style.display = "none";
  document.getElementById("registrer").style.display = "none";
  document.getElementById("hjem").style.display = "none";
  document.getElementById("sok").style.display = "none";
  document.getElementById("handleliste").style.display = "none";
  document.getElementById("tilbud").style.display = "none";
  document.getElementById("forbruk").style.display = "none";

  document.getElementById(navn).style.display = "block";

  // Menyen nederst skal bare vises når man er logget inn
  if (navn == "start" || navn == "logginn" || navn == "registrer") {
    document.getElementById("meny").style.display = "none";
  } else {
    document.getElementById("meny").style.display = "flex";
  }
}

// Her lagres brukeren som blir registrert
let lagretBrukernavn = "";
let lagretPassord = "";
let antallVarer = 3;

// Logg inn
function loggInn() {
  let brukernavn = document.getElementById("brukernavn").value;
  let passord = document.getElementById("passord").value;

  if (brukernavn == "" || passord == "") {
    alert("Du må skrive brukernavn og passord");
  } else if (lagretBrukernavn != "" && (brukernavn != lagretBrukernavn || passord != lagretPassord)) {
    alert("Feil brukernavn eller passord");
  } else {
    document.getElementById("hei").innerHTML = "Hei, " + brukernavn + "!";
    visSide("hjem");
  }
}

// Registrer ny bruker
function registrer() {
  let navn = document.getElementById("navn").value;
  let brukernavn = document.getElementById("nyttBrukernavn").value;
  let passord = document.getElementById("nyttPassord").value;

  if (navn == "" || brukernavn == "" || passord == "") {
    alert("Du må fylle ut alt");
  } else {
    lagretBrukernavn = brukernavn;
    lagretPassord = passord;
    document.getElementById("hei").innerHTML = "Hei, " + navn + "!";
    visSide("hjem");
  }
}

// Søk etter en vare og vis prisen i butikkene
function sok() {
  let vare = document.getElementById("sokefelt").value.toLowerCase();
  let resultat = document.getElementById("resultat");

  if (vare == "melk") {
    resultat.innerHTML = "Kiwi: 22 kr <br> Rema 1000: 23 kr <br> Coop Extra: 25 kr <br><br> <b>Billigst: Kiwi</b>";
  } else if (vare == "brød") {
    resultat.innerHTML = "Kiwi: 30 kr <br> Rema 1000: 29 kr <br> Coop Extra: 33 kr <br><br> <b>Billigst: Rema 1000</b>";
  } else if (vare == "egg") {
    resultat.innerHTML = "Kiwi: 45 kr <br> Rema 1000: 44 kr <br> Coop Extra: 49 kr <br><br> <b>Billigst: Rema 1000</b>";
  } else if (vare == "") {
    resultat.innerHTML = "Du må skrive noe først.";
  } else {
    resultat.innerHTML = "Fant ikke varen. Prøv melk, brød eller egg.";
  }
}

// Legg til en ny vare i handlelista
function leggTilVare() {
  let vare = document.getElementById("nyVare").value;

  if (vare != "") {
    document.getElementById("liste").innerHTML += "<p><input type='checkbox' onclick='krysseAv(this)'> " + vare + "</p>";
    document.getElementById("nyVare").value = "";
    antallVarer = antallVarer + 1;
    document.getElementById("antall").innerHTML = antallVarer + " varer på lista";
  }
}

// Streker over en vare når man krysser den av
function krysseAv(boks) {
  if (boks.checked) {
    boks.parentElement.className = "ferdig";
  } else {
    boks.parentElement.className = "";
  }
}

// Setter et nytt forbruksmål
function settMaal() {
  let maal = document.getElementById("nyttMaal").value;

  if (maal == "" || maal <= 0) {
    alert("Skriv et mål som er større enn 0");
  } else {
    let prosent = Math.round(450 / maal * 100);
    document.getElementById("maal").innerHTML = maal;
    document.getElementById("fremgang").innerHTML = prosent + "%";

    // Baren kan ikke bli bredere enn 100%
    if (prosent > 100) {
      document.getElementById("fremgang").style.width = "100%";
      document.getElementById("fremgang").style.backgroundColor = "red";
    } else {
      document.getElementById("fremgang").style.width = prosent + "%";
      document.getElementById("fremgang").style.backgroundColor = "green";
    }
    document.getElementById("nyttMaal").value = "";
  }
}

// Startsiden vises først
visSide("start");
