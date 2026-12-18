// --- Broodje samenstellen ---

// Selecteer buttons met behulp van '.card__broodje', '.card__saus' en '.card__beleg'
let broodjeEls = document.querySelectorAll(".card__broodje");
let sausEls = document.querySelectorAll(".card__saus");
let belegEls = document.querySelectorAll(".card__beleg");
broodjeEls.forEach((broodje) => {
  broodje.addEventListener("click", () => {
    broodjeEls.forEach((element) => {
      element.classList.remove("active");
    });
    broodje.classList.add("active");
  });
});
sausEls.forEach((saus) => {
  saus.addEventListener("click", () => {
    sausEls.forEach((element) => {
      element.classList.remove("active");
    });
    saus.classList.add("active");
  });
});
belegEls.forEach((beleg) => {
  beleg.addEventListener("click", (event) => {
    belegEls.forEach((element) => {
      element.classList.remove("active");
    });
    beleg.classList.add("active");
  });
  console.log(beleg);
});

// Maak een variabele aan voor het geselecteerde broodje, saus en beleg in op te slagen.

// Voeg een event listener toe op alle geselecteerde buttons.
// De event listener luistert naar een 'click' event.

// Verander de '.active' class

// Slaag de geselecteerde waarde op in de juiste variabele.
// De waarde staat in het data-attribuut 'data-value' van de button.

// --- Broodje bestellen ---

// Selecteer de bestel button en slaag deze op in een variabele genaamd 'bestelBtn'

// Selecteer de containers met classes 'cooking__message-waiting' en 'cooking__message-done'

// Selecteer alle <span> elementen

let timerInterval;

bestelBtn.addEventListener("click", () => {
  if (timerInterval) clearInterval(timerInterval);

  // Indien broodje, saus of beleg nog niet gekozen, toon alert

  // Vul de tekst in van de span elementen

  let timerValue = // randomNumber tussen 10 en 30
    (spanTimer.textContent = timerValue);

  // Zet de display property van .cooking__message-done terug naar flex

  // Zet de display property van .cooking__message-waiting terug naar none

  timerInterval = setInterval(() => {
    timerValue--;
    spanTimer.textContent = timerValue;

    if (timerValue <= 0) {
      clearInterval(timerInterval);
      alert("Je bestelling is klaar om af te halen!");
    }
  }, 1000);
});

// Helper functies
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
