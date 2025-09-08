//properties (color, size, height, position, order)

// Button class to represent a game button
export class GameButton {
	constructor(number, color, height, width) {
		this.number = number;
		this.color = color;
		this.height = height;
		this.width = width;
		this.element = this.createElement();
	}
	createElement() {
		const btn = document.createElement('button');
		btn.textContent = this.number;
		btn.style.backgroundColor = this.color;
		btn.style.width = '220px';
		btn.style.height = '120px';
		btn.style.fontSize = '2.5em';
		btn.style.position = 'absolute'; //allows the button to be attached anywhere
		btn.disabled = true;
		return btn;
	}
	setPosition(top, left) {
		this.element.style.top = `${top}px`; 
		this.element.style.left = `${left}px`;
	}
	showNumber() {
		this.element.textContent = this.number;
	}
	hideNumber() {
		this.element.textContent = '';
	}
	enable() {
		this.element.disabled = false;
	}
	disable() {
		this.element.disabled = true;
	}
}