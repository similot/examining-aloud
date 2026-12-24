function randomiseUnderline() {
    document.querySelectorAll('.section-heading').forEach((heading) => {
        const width = 1 + Math.random() * 3.4; // 0.6em to 2em
        const position = Math.random() * 75;

        heading.style.setProperty('--line-width', `${width}em`);
        heading.style.setProperty('--line-position', `${position}%`);
    });
}

export { randomiseUnderline };