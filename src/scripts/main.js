
// importation de la classe Game.js
import Game from './game.js';

// mise en place de l'action des clics sur les boutons + les gestionnaires du clavier pour contrôler le panier
const init = () => {
   const canvas = document.getElementById("playfield");
   const game = new Game(canvas);
   document.getElementById('stopAndStartGame').addEventListener('click', game.startOrStop.bind(game))

   window.addEventListener('keyup', game.keyUpHandlerForArc.bind(game));
   window.addEventListener("keydown", game.keyDownHandlerForArc.bind(game));
}

window.addEventListener("load", init);

//
console.log('le bundle a été généré');
