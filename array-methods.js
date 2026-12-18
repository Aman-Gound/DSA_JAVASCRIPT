// // JAVASCRIPT ARRAY METHODS — DSA reference
// // Run: node array-methods.js
// // Each example uses a fresh array unless otherwise stated.

// // 1. CREATION AND STATIC METHODS
// console.log("Array.of:", Array.of(1, 2, 3)); // [1, 2, 3]
// console.log("Array.from:", Array.from("abc")); // ['a', 'b', 'c']
// console.log('Array.from with mapping:', Array.from({ length: 5 }, (_, i) => i + 1)); // [1,2,3,4,5]
// console.log('Array.isArray:', Array.isArray([1, 2])); // true
// console.log('fill:', new Array(5).fill(0)); // [0,0,0,0,0]
// console.log('2D array:', Array.from({ length: 2 }, () => new Array(3).fill(0)));

// // 2. ACCESS AND SEARCH
// console.log('length:', [10, 20, 30].length); // 3 (property, not method)
// console.log('index:', [10, 20, 30][0]); // 10
// console.log('at:', [10, 20, 30].at(-1)); // 30
// console.log('includes:', [10, 20, 30].includes(20)); // true
// console.log('indexOf:', [10, 20, 10].indexOf(10)); // 0
// console.log('lastIndexOf:', [10, 20, 10].lastIndexOf(10)); // 2
// console.log('find:', [10, 20, 30].find(x => x > 15)); // 20
// console.log('findIndex:', [10, 20, 30].findIndex(x => x > 15)); // 1
// console.log('findLast:', [10, 20, 30].findLast(x => x > 15)); // 30
// console.log('findLastIndex:', [10, 20, 30].findLastIndex(x => x > 15)); // 2

// // 3. MUTATING METHODS — change the original array
// {
//   let arr = [10, 20, 30];
//   console.log('push return:', arr.push(40), 'array:', arr); // 4, [10,20,30,40]
//   console.log('pop return:', arr.pop(), 'array:', arr); // 40, [10,20,30]
//   console.log('unshift return:', arr.unshift(5), 'array:', arr); // 4, [5,10,20,30]
//   console.log('shift return:', arr.shift(), 'array:', arr); // 5, [10,20,30]
//   console.log('splice delete:', arr.splice(1, 1), 'array:', arr); // [20], [10,30]
//   arr.splice(1, 0, 20); // insert without deleting
//   arr.splice(1, 1, 99); // replace
//   console.log('splice insert/replace:', arr); // [10,99,30]
// }
// console.log('sort ascending:', [40, 5, 100, 1].sort((a, b) => a - b)); // [1,5,40,100]
// console.log('sort descending:', [40, 5, 100, 1].sort((a, b) => b - a)); // [100,40,5,1]
// console.log('reverse:', [1, 2, 3].reverse()); // [3,2,1]
// console.log('fill range:', [1, 2, 3, 4].fill(0, 1, 3)); // [1,0,0,4]
// console.log('copyWithin:', [1, 2, 3, 4, 5].copyWithin(0, 3)); // [4,5,3,4,5]

// // 4. COPYING, COMBINING AND CONVERSION
// console.log('slice:', [10, 20, 30, 40].slice(1, 3)); // [20,30]; end excluded
// console.log('slice negative:', [10, 20, 30, 40].slice(-2)); // [30,40]
// console.log('concat:', [1, 2].concat([3, 4])); // [1,2,3,4]
// console.log('join:', [1, 2, 3].join('-')); // '1-2-3'
// console.log('flat:', [1, [2, [3]]].flat(2)); // [1,2,3]
// console.log('toString:', [1, 2, 3].toString()); // '1,2,3'
// console.log('toLocaleString:', [1000, 2000].toLocaleString('en-US')); // '1,000,2,000'

// // 5. CALLBACK METHODS
// console.log('map:', [1, 2, 3].map(x => x * 2)); // [2,4,6]
// console.log('filter:', [1, 2, 3, 4].filter(x => x % 2 === 0)); // [2,4]
// console.log('reduce:', [1, 2, 3, 4].reduce((acc, curr) => acc + curr, 0)); // 10
// console.log('reduceRight:', ['a', 'b', 'c'].reduceRight((acc, curr) => acc + curr, '')); // 'cba'
// [10, 20, 30].forEach((value, index) => console.log('forEach:', index, value));
// console.log('some:', [1, 3, 4].some(x => x % 2 === 0)); // true
// console.log('every:', [2, 4, 6].every(x => x % 2 === 0)); // true
// console.log('flatMap:', [1, 2, 3].flatMap(x => [x, x * 2])); // [1,2,2,4,3,6]

// // 6. ITERATOR METHODS
// console.log('keys:', [...[10, 20, 30].keys()]); // [0,1,2]
// console.log('values:', [...[10, 20, 30].values()]); // [10,20,30]
// console.log('entries:', [...[10, 20, 30].entries()]); // [[0,10],[1,20],[2,30]]
// console.log('Symbol.iterator:', [...[10, 20][Symbol.iterator]()]); // [10,20]

// // 7. MODERN NON-MUTATING METHODS (require a recent runtime)
// {
//   const arr = [3, 1, 2];
//   if (typeof arr.toSorted === 'function') {
//     console.log('toSorted:', arr.toSorted((a, b) => a - b)); // [1,2,3]
//     console.log('toReversed:', arr.toReversed()); // [2,1,3]
//     console.log('toSpliced:', arr.toSpliced(1, 1, 99)); // [3,99,2]
//     console.log('with:', arr.with(0, 99)); // [99,1,2]
//     console.log('original:', arr); // [3,1,2]
//   }
// }

// // 8. DSA OPERATIONS (not Array methods)
// {
//   let arr = [4, 2, 7, 1, 9, 2];
//   console.log('maximum:', Math.max(...arr)); // 9
//   console.log('minimum:', Math.min(...arr)); // 1
//   console.log('unique:', [...new Set(arr)]); // [4,2,7,1,9]
//   console.log('copy:', [...arr]);
//   [arr[0], arr[1]] = [arr[1], arr[0]];
//   console.log('swap:', arr); // [2,4,7,1,9,2]
//   const hash = new Array(10).fill(0);
//   for (let i = 0; i < arr.length; i++) hash[arr[i]]++;
//   console.log('frequency of 2:', hash[2]); // 2
// }

// // 9. ASYNCHRONOUS ARRAY CREATION (modern runtime)
// async function asyncExample() {
//   if (typeof Array.fromAsync === 'function') {
//     console.log('Array.fromAsync:', await Array.fromAsync([Promise.resolve(1), Promise.resolve(2)])); // [1,2]
//   }
// }
// asyncExample().catch(console.error);
