// TODO
// 1. Changer la couleur du paragraphe
const aMettreEnRouge = document.querySelector("#a-mettre-en-rouge");
aMettreEnRouge.style.color = "red";

// 2. Réagir à un click sur le bouton
const enRougeSuiteAClick = document.querySelector("#en-rouge-suite-a-click");
enRougeSuiteAClick.addEventListener("click", (evt) => {
  enRougeSuiteAClick.style.color = "red";
});

// 3. Réagir à un click sur chaque élément H2
const titresH2 = document.querySelectorAll("h2");
titresH2.forEach((elem) => {
  elem.addEventListener("click", (evt) => {
    console.log(evt.target);
    evt.target.style.color = "red";
  });
});