import GameElement from "./GameElement";
import arcImg from '../assets/images/arc.png';

export default class Arc extends GameElement {

    fleches;
    static ARC_WIDTH = 96;
    static ARC_HEIGHT = 71;
    static #ARC_MOVE_X = 10;
    static #ARC_MOVE_Y = 10;
    constructor(x, y, fleches = 5) {
        super(x, y, arcImg);
        this.fleches = fleches;
    }


    move(canvas) {
        let newX = this.x + this.deltaX;
        let newY = this.y + this.deltaY;
        if (newX > canvas.width - this.width) {
            newX = canvas.width - this.width;
        } else if (newX < 0) {
            newX = 0;
        }
        if (newY > canvas.height - this.height) {
            newY = canvas.height - this.height;
        } else if (newY < 100) {
            newY = 100;
        }

        this.x = newX;
        this.y = newY;
    }

    moveUp() {
        this.deltaY = - Math.abs(Arc.#ARC_MOVE_Y);
        this.deltaX = 0;
    }

    /**
     * Allow to move the starship down.
     */
    moveDown() {
        this.deltaY = Math.abs(Arc.#ARC_MOVE_Y);
        this.deltaX = 0;
    }


    moveLeft() {
        this.deltaX = - Math.abs(Arc.#ARC_MOVE_X);
        this.deltaY = 0;
    }

    moveRight() {
        this.deltaX = Math.abs(Arc.#ARC_MOVE_X);
        this.deltaY = 0;
    }

    stop() {
        this.deltaX = 0;
        this.deltaY = 0;
    }
}