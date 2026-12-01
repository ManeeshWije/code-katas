import { readFile } from 'node:fs/promises';
async function part1(filename) {
    const file = await readFile(filename, { encoding: 'utf8' });
    const nums = file
        .trim()
        .split('\n')
        .map(num => parseInt(num));
    const freqMap = new Map();
    for (const num of nums) {
        const current = freqMap.get(num);
        if (!current) {
            freqMap.set(num, 1);
        }
        else {
            freqMap.set(num, current + 1);
        }
    }
    const sorted = Array.from(freqMap.entries()).sort((a, b) => b[1] - a[1]);
    const first = sorted[0];
    const second = sorted[1];
    const third = sorted[2];
    let res = 0;
    if (first && second && third) {
        res = first[0] * second[0] * third[0];
    }
    return res;
}
console.log(await part1('./real_input'));
async function part2(filename) {
    const file = await readFile(filename, { encoding: 'utf8' });
    const nums = file
        .trim()
        .split('\n')
        .map(num => parseInt(num));
    const freqMap = new Map();
    for (const num of nums) {
        const current = freqMap.get(num);
        if (!current) {
            freqMap.set(num, 1);
        }
        else {
            freqMap.set(num, current + 1);
        }
    }
    const sorted = Array.from(freqMap.entries()).sort((a, b) => a[1] - b[1]);
    const first = sorted[0];
    const second = sorted[1];
    const third = sorted[2];
    let res = 0;
    if (first && second && third) {
        res = first[0] * second[0] * third[0];
    }
    return res;
}
console.log(await part2('./real_input'));
