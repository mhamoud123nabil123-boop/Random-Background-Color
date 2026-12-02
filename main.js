let chars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "a", "b", "c", "d", "e", "f"];

let hex = `#`;

for (let index = 0; index < 6; index++) {
  hex += chars[Math.floor(Math.random() * chars.length)];
}

document.body.textContent = hex;

document.body.style.backgroundColor = hex;
