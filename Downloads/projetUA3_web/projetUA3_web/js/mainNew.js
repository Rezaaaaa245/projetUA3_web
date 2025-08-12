// main.js
import { creerGrilleJeu, deplacerMineur, rejouerPartie } from "./new.js";

let grilleCourante;

// Initialisation du jeu
const initialisationJeu = () => {
  grilleCourante = creerGrilleJeu();
};

// Boutons de déplacement
document.getElementById("haut").addEventListener("click", () => deplacerMineur("haut", grilleCourante));
document.getElementById("bas").addEventListener("click", () => deplacerMineur("bas", grilleCourante));
document.getElementById("gauche").addEventListener("click", () => deplacerMineur("gauche", grilleCourante));
document.getElementById("droite").addEventListener("click", () => deplacerMineur("droite", grilleCourante));

// Quitter 
document.getElementById("quitter").addEventListener("click", () => {
  document.getElementById("resultat").style.display = "flex";
});

// Rejouer
document.getElementById("rejouer").addEventListener("click", () => {
  grilleCourante = rejouerPartie();
});

// Lancement initial
window.addEventListener("DOMContentLoaded", () => {
  initialisationJeu();
});
