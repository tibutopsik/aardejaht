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

for (let y = 0; y< map.length; y++) {
    let row = map[y];
    for (let x = 0; x < row.length; x++) {
        let tile = row[x];
        console.log("x=" + x + " y=" + y + ": " + tile);
    }
}