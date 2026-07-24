import cibleImg from '../assets/images/cible.png';
import GameElement from "./GameElement";

export default class Cible extends GameElement {
    // Pour ajouter un peu de modularité au jeu, les points que peut apporter une cible est paramètrable
    points;
    static CIBLE_WIDTH = 64;
    constructor(x, y = 0, points = 1000) {
        super(x, y, cibleImg);
        this.points = points;
    }
}