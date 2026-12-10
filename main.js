console.log("mäng algas")

const playername = "hiir";

console.log(playername)

let playerX = 2
let playerY = 0

console.log(playername + " asukoht on x=" + playerX + " y=" + playerY)

const map = [
    "##########",
    "#..T..#..#",
    "#........#",
    "###......#",
    "#........#",
    "#....#...#",
    "##########",
];
const board = document.getElementById("board");
board.style.gridTemplateColumns = "repeat(" + map[0].length + ", 48px";
for (let y = 0; y< map.length; y++) {
    let row = map[y];
    for (let x = 0; x < row.length; x++) {
        let tile = row[x];
        const cell = document.createElement("div");
        cell.className = "cell";
        board.appendChild(cell);
    }
}