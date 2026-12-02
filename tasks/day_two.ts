import * as fs from 'fs';
const inputs = fs.readFileSync('day_two/input.txt', 'utf-8').split('\n');
const program = inputs.join('').trim();

console.log(inputs);

const COLORS = {"r": 0, "o": 1, "y": 2, "g": 3, "b": 4, "v": 5};
type cK = keyof typeof COLORS;
let idx: number = 0;

// roygbv
let routeIdx: number = 0;
let route: string = 'roygbv';
let pos: number = 0;
let sum: number = 0;

for (const ch of program) {
    const trg = COLORS[ch as cK];
    const distance: number = ((((trg - pos - 1) % 6) + 6) % 6) + 1;
    sum += distance;
    pos = trg;
}

console.log(sum);

const counts: number[] = new Array(6).fill(0);

for (const ch of program) {
    counts[route.indexOf(ch)]++;
}

let remaining: number = counts.reduce((a, b) => a + b, 0);
pos = 0;
sum = 0;

while (remaining > 0) {
    let best = -1;
    let bestIdx = -1;
    let bestDistance = 0;

    for (let i: number = 0; i < route.length; i++) { 
        if (counts[i] === 0) continue;
        const distance = (((i - pos - 1) % 6) + 6) % 6 + 1;
        
        if (distance > bestDistance) {
            bestDistance = distance;
            best = i;
        }
    }

    counts[best]--;
    remaining--;
    sum += bestDistance;
    pos = best;
}

console.log(sum);   