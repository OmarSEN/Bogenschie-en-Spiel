export default class GameElement {
    x;
    y;
    deltaX;
    deltaY;
    image;


    constructor(x, y, imgSrc, deltaX = 0, deltaY = 0) {
        this.x = x;
        this.y = y;
        this.deltaX = deltaX;
        this.deltaY = deltaY;
        this.image = this.#createImage(imgSrc);
    }

    #createImage(imageSource) {
        const newImg = new Image();
        newImg.src = imageSource;
        return newImg;
    }

    draw(context) {
        context.drawImage(this.image, this.x, this.y);
    }

    get width() {
        return this.image.width;
    }
    get height() {
        return this.image.height;
    }
    move(canvas) {
        this.x += this.deltaX;
        this.y += this.deltaY;
    }

    isInCollisionWith(element) {
        const p1_x = Math.max(this.x, element.x);
        const p1_y = Math.max(this.y, element.y);
        const p2_x = Math.min(this.x + this.width, element.x + element.width);
        const p2_y = Math.min(this.y + this.height, element.y + element.height);
        const collisionOccured = p1_x < p2_x && p1_y < p2_y;
        return collisionOccured;
    }
}