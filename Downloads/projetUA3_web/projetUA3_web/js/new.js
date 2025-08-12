// fonction.js

const images = {
  mineur: "./img/hero.png",
  pierre: "./img/tile_roche.png",
  cristal: "./img/tile_cristal.png",
  vide: "./img/tile_vide.png",
};

const largeur = 20;
const hauteur = 15;
const maxCristaux = 38;
let energie = 40;
let score = 0;

const creerGrilleJeu = () => {
  energie = 40;
  score = 0;
  afficherEnergie();
  document.getElementById("cristalResultat").textContent = "Cristaux : 0";
  document.getElementById("nombreCristaux").textContent = "0";
  document.getElementById("resultat").style.display = "none";

  const grille = Array.from({ length: hauteur }, () =>
    Array.from({ length: largeur }, () => ({ type: "pierre" }))
  );

  positionnerCristaux(grille);
  const centreX = Math.floor(largeur / 2);
  const centreY = Math.floor(hauteur / 2);
  grille[centreY][centreX] = {
    type: "mineur",
    x: centreX,
    y: centreY,
  };
  grille.mineur = grille[centreY][centreX];

  afficherGrille(grille);
  return grille;
};

const positionnerCristaux = (grille) => {
  let count = 0;
  const centreX = Math.floor(largeur / 2);
  const centreY = Math.floor(hauteur / 2);

  while (count < maxCristaux) {
    const x = Math.floor(Math.random() * largeur);
    const y = Math.floor(Math.random() * hauteur);
    const dist = Math.abs(x - centreX) + Math.abs(y - centreY);

    if (dist > 1 && grille[y][x].type !== "cristal") {
      grille[y][x] = { type: "cristal" };
      count++;
    }
  }
};

const deplacerMineur = (direction, grille) => {
  const directions = {
    haut: { dx: 0, dy: -1 },
    bas: { dx: 0, dy: 1 },
    gauche: { dx: -1, dy: 0 },
    droite: { dx: 1, dy: 0 },
  };

  if (energie <= 0 || !grille.mineur) return;

  const { dx, dy } = directions[direction];
  const { x, y } = grille.mineur;

  const newX = x + dx;
  const newY = y + dy;

  if (
    newX < 0 ||
    newX >= largeur ||
    newY < 0 ||
    newY >= hauteur
  ) return;

  const cible = grille[newY][newX];
  const contientCristal = cible?.type === "cristal";

  grille[y][x] = { type: "vide" };
  grille[newY][newX] = { type: "mineur", x: newX, y: newY };
  grille.mineur = grille[newY][newX];

  if (cible?.type === "pierre" || contientCristal) {
    energie--;
    afficherEnergie();
  }

  if (contientCristal) {
    score++;
    document.getElementById("nombreCristaux").textContent = score;
    document.getElementById("cristalResultat").textContent = `Cristaux : ${score}`;
  }

  afficherGrille(grille);

  if (energie === 0 || score === maxCristaux) {
    document.getElementById("resultat").style.display = "flex";
  }
};

const afficherGrille = (grille) => {
  const conteneur = document.getElementById("grille");
  conteneur.innerHTML = "";
  conteneur.style.gridTemplateColumns = `repeat(${largeur}, 1fr)`;
  conteneur.style.gridTemplateRows = `repeat(${hauteur}, 1fr)`;

  for (let y = 0; y < hauteur; y++) {
    for (let x = 0; x < largeur; x++) {
      const cellule = grille[y][x];
      const div = document.createElement("div");
      div.className = "case";

      const type = cellule?.type || "vide";
      const imgSrc = images[type] || images.vide;
      div.innerHTML = `<img src="${imgSrc}" class="img" alt="${type}">`;

      conteneur.appendChild(div);
    }
  }
};

const afficherEnergie = () => {
  const barre = document.getElementById("progressBarGreen");
  const texte = document.getElementById("energie");
  const pourcentage = (energie / 40) * 100;
  barre.style.width = `${pourcentage}%`;
  texte.textContent = `${energie} / 40`;
};

const rejouerPartie = () => {
  return creerGrilleJeu();
};

export { creerGrilleJeu, deplacerMineur, rejouerPartie };
