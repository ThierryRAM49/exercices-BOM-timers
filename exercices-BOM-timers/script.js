/* Exercice 1 : Informations sur le navigateur
Objectif pédagogique : Explorer les propriétés de l’objet navigator .
Énoncé :
Créez une page qui affiche les informations suivantes :
Le nom du navigateur
La langue préférée de l’utilisateur
Si Java est activé
Consigne :
Utilisez l’objet navigator . Affichez les résultats dans des éléments HTML ( div , p ,
etc.).  */
/*
const navigateur = document.querySelector(".navigateur");
const langues = document.querySelector(".langues");
const js = document.querySelector(".js");

navigateur.textContent = navigator.appName;
langues.textContent = navigator.language;
js.textContent = navigator.javaEnabled();
*/

/*  Exercice 2 : Redirection après un délai
Objectif pédagogique : Utiliser setTimeout avec location .
Énoncé :
Créez une page avec un message : « Vous allez être redirigé dans 5 secondes
». Après 5 secondes, redirigez l’utilisateur vers une autre page (par exemple :
https://example.com ).
Consigne :
Utilisez setTimeout et window.location.href .  */

/*
setTimeout(() => {
  window.location.href = "https://youtube.com/watch?v=dQw4w9WgXcQ";
}, 5000);

*/

/*  Exercice 3 : Détection de sortie de page
Objectif pédagogique : Intercepter la fermeture ou le rechargement de la page.
Énoncé :
Affichez un message de confirmation si l’utilisateur essaie de fermer ou
recharger la page.
Consigne :

Utilisez l’événement beforeunload .

// Affichez un message de confirmation si l’utilisateur essaie de fermer ou
recharger la page.
*/
/*
// Utilisez l’événement beforeunload .
window.addEventListener("beforeunload", () => {

})
alert ("Etes-vous sur de vouloir quitter ?");
*/

/*  Exercice 4 : Ouvrir et fermer une nouvelle fenêtre
Objectif pédagogique : Utiliser window.open et window.close .
Énoncé :
Créez deux boutons :
Un bouton "Ouvrir une fenêtre" qui ouvre une nouvelle fenêtre de
300x300 pixels avec une URL donnée.
Un bouton "Fermer la fenêtre" qui ferme la fenêtre ouverte précédemment.
Consigne :
Stockez une référence à la fenêtre ouverte afin de pouvoir la fermer
ensuite.  */

// ouvrir une fenetre
/*
let nouvelleFenetre;

const btn_open = document.querySelector("#btn_open");
btn_open.addEventListener("click", () => {
  // Ouvrir une fenêtre vide de 300x300
  nouvelleFenetre = window.open("about:blank", "maFenetre", "width=300,height=300");
});

// fermer la fenetre
const btn_close = document.querySelector("#btn_close");
btn_close.addEventListener("click", () => {
  // Vérifier si la fenêtre existe et n'est pas fermée
  if (nouvelleFenetre && !nouvelleFenetre.closed) {
    nouvelleFenetre.close();
  }
});
*/

/*  Exercice 5 : Suivi de la position du scroll
Objectif pédagogique : Utiliser window.scrollY et l’événement scroll .
Énoncé :
Créez une page suffisamment longue pour pouvoir défiler. Affichez
dynamiquement la position verticale de la barre de défilement en pixels.
Consigne :
Mettez à jour un élément HTML avec la valeur de scrollY .  */

// Afficher la position verticale de la barre de défilement en pixels.
/*
const scrollY = document.querySelector(".scrollY");
window.addEventListener("scroll", () => {

});
scrollY.textContent = window.scrollY;
*/

/*  Exercice 6 : Affichage de l'heure en temps réel
Objectif pédagogique : Utiliser setInterval pour mettre à jour régulièrement une
information.
Énoncé :
Affichez l’heure actuelle (heures, minutes, secondes) et mettez-la à jour
automatiquement toutes les secondes.
Consigne :
Utilisez setInterval et l’objet Date .  */

//en 12h
// let heure = document.querySelector("#heurReal");
// setInterval(() => {
//   heure.textContent = new Date().toLocaleTimeString();
// }, 1000);

// //en 24h
// setInterval(() => {
//   heure.textContent = new Date().toLocaleTimeString("en-US", {
//     hour12: false,
//   });
// }, 1000);



/*  Exercice 7 : Détecter l'inactivité de l'utilisateur
Objectif pédagogique : Combiner timers et événements utilisateurs.
Énoncé :
Affichez un message « Vous êtes inactif depuis 10 secondes » si aucun clic ou
mouvement de souris n’a lieu pendant 10 secondes.
Consigne :
Réinitialisez le timer à chaque activité de l’utilisateur.

*/
/*
let message = document.querySelector("#messageEvent");
let timer;
window.addEventListener("mousemove", () => {
  clearTimeout(timer);
  message.textContent = "Vous etes actif";
  timer = setTimeout(() => {
    message.textContent = "Vous êtes inactif depuis 10 secondes";
  }, 1000);
});
*/





