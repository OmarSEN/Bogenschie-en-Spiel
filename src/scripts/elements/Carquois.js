import carquoisImg from '../assets/images/fleches.png';
import GameElement from "./GameElement";

export default class Carquois extends GameElement {
    // Pour ajouter un peu de modularité au jeu, les fleches que peut donner un carquois est paramètrable
    nbFleches;
    static CARQUOIS_WIDTH = 27;
    static CARQUOIS_HEIGHT = 72;
    constructor(x, y, nbFleches = 5) {
        super(x, y, carquoisImg);
        this.nbFleches = nbFleches;
    }
}