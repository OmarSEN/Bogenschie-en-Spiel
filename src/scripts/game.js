import Arc from "./elements/Arc";
import Cible from "./elements/Cible";
import Fleche from "./elements/Fleche";
import Carquois from "./elements/Carquois";
import Oiseau from "./elements/Oiseau";

export default class Game {
   static CARQUOIS_INTERVAL_MS = 1500;
   static CARQUOIS_APPEARANCE_CHANCE = 0.5;
   static OISEAU_INTERVAL_MS = 1000;
   static OISEAU_APPEARANCE_CHANCE = 0.75;
   static OISEAU_DELTAX = 4;
   #canvas;
   #context;
   scoreElement;
   nbArrowsElement;
   livesElement;
   arc;
   cible = null;
   fleches = [];
   carquois = null;
   carquoisInterval;
   oiseaux = [];
   oiseauxInterval;
   raf = null;
   lives = 3;
   // Attribut très spécifiquement créé pour régler le soucis ou le keyUp entre en conflit et arrête le mouvement alors qu'on a appuyé sur une autre direction avant de lacher l'ancienne
   #arcMovingDirections = [];
   // à compléter

   constructor(canvas) {
      this.#canvas = canvas;
      this.#context = canvas.getContext("2d");
      this.scoreElement = document.getElementById('score');
      this.nbArrowsElement = document.getElementById('nbArrows');
      this.livesElement = document.getElementById('lifes');
      this.arc = new Arc((this.canvas.width - Arc.ARC_WIDTH) / 2 , this.canvas.height - Arc.ARC_HEIGHT);
      this.nbArrowsElement.innerHTML = this.arc.fleches;
      this.cible = this.#createCible();
      this.carquoisInterval = setInterval(this.#createCarquois.bind(this), Game.CARQUOIS_INTERVAL_MS);
      this.oiseauxInterval = setInterval(this.#createOiseau.bind(this), Game.OISEAU_INTERVAL_MS);
      // à compléter
   }

   #createFleche() {
      this.fleches.push(new Fleche(this.arc.x - Fleche.FLECHE_WIDTH + Arc.ARC_WIDTH / 2, this.arc.y - Fleche.FLECHE_HEIGHT));
   }

   #createCarquois() {
      const randomChance = Math.random();
      if (randomChance >= Game.CARQUOIS_APPEARANCE_CHANCE) {
         const randomX = this.#randomBetween(0, this.#canvas.width - Carquois.CARQUOIS_WIDTH);
         const randomY = this.#randomBetween(100, 400);
         this.carquois = new Carquois(randomX, randomY);
      }
   }

   #createOiseau() {
      const randomChance = Math.random();
      if (randomChance <= Game.OISEAU_APPEARANCE_CHANCE) {
         const dir = this.#randomBetween(0, 1) === 1? Oiseau.GAUCHE_DROITE : Oiseau.DROITE_GAUCHE;
         const randomX = dir === Oiseau.GAUCHE_DROITE? 0 : this.#canvas.width - Oiseau.OISEAU_WIDTH;
         const randomY = this.#randomBetween(100, 400);
         this.oiseaux.push(new Oiseau(randomX, randomY, dir, Game.OISEAU_DELTAX));
      }
   }

   #createCible () {
      const randomX = this.#randomBetween(0, this.#canvas.width - Cible.CIBLE_WIDTH);
      return new Cible(randomX);
   }

   /** donne accès au canvas correspondant à la zone de jeu */
   get canvas() {
      return this.#canvas;
   }

   moveAndDraw() {
      this.#context.clearRect(
          0,
          0,
          this.canvas.width,
          this.canvas.height
      );

      this.arc.move(this.#canvas);
      this.arc.draw(this.#context);

      if (this.cible == null) {
         this.cible = this.#createCible();
      }

      this.cible.draw(this.#context);

      this.fleches.forEach(fleche => {
         fleche.move(this.#canvas);
         fleche.draw(this.#context);

         if (fleche.isInCollisionWith(this.cible)) {
            console.log('Target Hit!!');
            this.#deltaScore(this.cible.points);
            this.cible = null;
            const flecheIndex = this.fleches.indexOf(fleche);
            if (flecheIndex > -1) this.fleches.splice(flecheIndex, 1);
         } else if (this.carquois && fleche.isInCollisionWith(this.carquois)){ // Comportement ajouté parce que ca me semblait pas logique que la flèche passe à travers
            this.carquois = null;
            const flecheIndex = this.fleches.indexOf(fleche);
            if (flecheIndex > -1) this.fleches.splice(flecheIndex, 1);
         } else if (fleche.y <= - Fleche.FLECHE_HEIGHT) {
            const flecheIndex = this.fleches.indexOf(fleche);
            if (flecheIndex > -1) this.fleches.splice(flecheIndex, 1);
         }
      });

      if (this.carquois) {
         this.carquois.draw(this.#context);
         if (this.carquois.isInCollisionWith(this.arc)){
            this.#updateFleches(this.carquois.nbFleches);
            this.carquois = null;
         }
      }

      this.oiseaux.forEach(oiseau => {
         oiseau.move(this.#canvas);
         oiseau.draw(this.#context);

         if (
             (oiseau.dir === Oiseau.GAUCHE_DROITE && oiseau.x >= this.#canvas.width)
             || (oiseau.dir === Oiseau.DROITE_GAUCHE && oiseau.x <= - Oiseau.OISEAU_WIDTH)
         ) {
            const oiseauIndex = this.oiseaux.indexOf(oiseau);
            if (oiseauIndex > -1) this.oiseaux.splice(oiseauIndex, 1);
         }

         if (oiseau.isInCollisionWith(this.arc)) {
            const oiseauIndex = this.oiseaux.indexOf(oiseau);
            if (oiseauIndex > -1) this.oiseaux.splice(oiseauIndex, 1);
            this.#looseLife();
            this.#deltaScore(-oiseau.damage);
         }

         if (this.carquois && oiseau.isInCollisionWith(this.carquois)) {
            this.carquois = null;
         }

         this.fleches.forEach(fleche => {
            if (oiseau.isInCollisionWith(fleche)) {
               const flecheIndex = this.fleches.indexOf(fleche);
               const oiseauIndex = this.oiseaux.indexOf(oiseau);
               if (flecheIndex > -1) this.fleches.splice(flecheIndex, 1);
               if (oiseauIndex > -1) this.oiseaux.splice(oiseauIndex, 1);
            }
         });
      })

      this.raf = window.requestAnimationFrame(this.moveAndDraw.bind(this));
   }

   #deltaScore(points) {
      const current = isNaN(parseInt(this.scoreElement.innerHTML))? 0 : parseInt(this.scoreElement.innerHTML);
      this.scoreElement.innerHTML = current + points;
   }

   #updateFleches(nbFleches) {
      this.arc.fleches = nbFleches;
      this.nbArrowsElement.innerHTML = nbFleches;
   }

   #looseLife() {
      if (this.lives <= 0) {
         console.log('Vous avez déjà perdu');
         return;
      }
      const elementToBeRemoved = document.getElementById("life-" + this.lives);
      this.lives--;
      this.livesElement.removeChild(elementToBeRemoved);
      if (this.lives <= 0) {
         if (alert('Vous avez perdu')) {}
         else window.location.reload();
      }
   }

   startOrStop() {
      if (this.raf === null) {
         this.moveAndDraw();
      } else {
         window.cancelAnimationFrame(this.raf);
         this.raf = null;
      }
   }

   /**
    * Gère le click sur les boutons.
    */
   keyDownHandlerForArc(event) {
      event.preventDefault();
      switch (event.key) {
         case "ArrowUp":
         case "UP":
            this.arc.moveUp();
            if(!this.#arcMovingDirections.includes(event.key)) this.#arcMovingDirections.push(event.key);
            break;
         case "ArrowDown":
         case "DOWN":
            this.arc.moveDown();
            if(!this.#arcMovingDirections.includes(event.key)) this.#arcMovingDirections.push(event.key);
            break;
         case "ArrowLeft":
         case "LEFT":
            this.arc.moveLeft();
            if(!this.#arcMovingDirections.includes(event.key)) this.#arcMovingDirections.push(event.key);
            break;
         case "ArrowRight":
         case "RIGHT":
            this.arc.moveRight();
            if(!this.#arcMovingDirections.includes(event.key)) this.#arcMovingDirections.push(event.key);
            break;
         case "Spacebar":
         case " ":
            if (this.arc.fleches > 0) {
               this.#createFleche();
               this.#updateFleches(this.arc.fleches - 1);
            }
            break;
         default:
            return;
      }
   }

   keyUpHandlerForArc(event) {
      event.preventDefault();
      switch (event.key) {
         case "ArrowLeft":
         case "Left":
         case "ArrowRight":
         case "Right":
         case "ArrowUp":
         case "Up":
         case "ArrowDown":
         case "Down":
            const moveIndex = this.#arcMovingDirections.indexOf(event.key);
            if (moveIndex > -1) this.#arcMovingDirections.splice(moveIndex, 1);
            if (this.#arcMovingDirections.length === 0) // Only stop moving if we keyupped all buttons
               this.arc.stop();
            break;
         default:
            return;
      }
   }

   #randomBetween(x, y) {
      return Math.floor(Math.random() * (y - x + 1) + x);
   }
}



