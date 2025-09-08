// movement.js, chatGPT was used to help generate the scrambling functions
export function scrambleButtons(buttons, btnHeight, btnWidth, topOffset = 100) {
    buttons.forEach(btn => {
        const left = Math.random() * (window.innerWidth - btnWidth);
        const top = topOffset + Math.random() * (window.innerHeight - btnHeight - topOffset);
        btn.setPosition(top, left);
    });
}

