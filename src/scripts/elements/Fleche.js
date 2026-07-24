import flecheImg from '../assets/images/fleche.png';
import GameElement from "./GameElement";

export default class Fleche extends GameElement {

    static FLECHE_WIDTH = 12;
    static FLECHE_HEIGHT = 72;
    constructor(x, y, deltaX = 0, deltaY = -8) {
        super(x, y, flecheImg, deltaX, deltaY);
    }
}