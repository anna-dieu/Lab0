//dictates the area for the game. array of buttons
export class Container {
    constructor(parentDiv) {
        this.parentDiv = parentDiv;
        this.buttons = [];
    }
    clear() {
        this.parentDiv.innerHTML = '';
        this.buttons = [];
    }
    addButton(btn) {
        this.buttons.push(btn);
        this.parentDiv.appendChild(btn.element);
    }
    layoutRow(btnWidth, btnGap, btnTop) {
        // Place buttons in a row, centered
        let left = 20;
        this.buttons.forEach(btn => {
            btn.setPosition(btnTop, left);
            left += btnWidth + btnGap;
        });
    }
}