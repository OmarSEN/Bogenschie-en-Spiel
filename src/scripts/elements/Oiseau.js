import oiseauDroiteGauche from '../assets/images/oiseau-voleur-droite-gauche.png';
import oiseauGaucheDroite from '../assets/images/oiseau-voleur-gauche-droite.png';
import GameElement from "./GameElement";

export default class Oiseau extends GameElement {
    static OISEAU_WIDTH = 96;
    static OISEAU_HEIGHT = 92;
    static DROITE_GAUCHE = 'DG';
    static GAUCHE_DROITE = 'GD';
    dir;
    damage;
    constructor(x, y, dir, deltaX, deltaY = 0, damage = 500) {
        let img;
        if (dir === Oiseau.DROITE_GAUCHE) {
            img = oiseauDroiteGauche;
            deltaX = - deltaX;
        } else {
            img = oiseauGaucheDroite;
        }
        super(x, y, img, deltaX);
        this.dir = dir;
        this.damage = damage;
    }
}