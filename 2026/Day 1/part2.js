let fs = require("fs");

let lines = fs.readFileSync("numbers.txt", "utf-8");

let arr = lines.split("\n");

//==========================================

let seen = {};

for (let i = 0; i < arr.length; i++) {
    let id = arr[i].trim();
    if (id in seen) {
        seen[id] = seen[id] + 1;
    } else {
        seen[id] = 1;
    }
}

let ids = Object.entries(seen);
//ids.sort((a,b) => b[1] - a[1]);
//const secondEntries = ids.map(subArray => subArray[1]);

//let answer = Number(ids[0][0]) * Number(ids[1][0]) * Number(ids[2][0]);

//console.log(answer);

//==========================================

ids.sort((a,b) => a[1] - b[1]);
let answer = Number(ids[0][0]) * Number(ids[1][0]) * Number(ids[2][0]);
console.log(answer);