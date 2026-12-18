// let arr = new Array(10).fill(0);

// let inputarr = [2, 3, 4, 5, 4, 6];

// for (let i = 0; i < inputarr.length; i++) {
//   arr[inputarr[i]] += 1;
// }
// console.log(arr);

// let arr = [2, 3, 4, 5, 4, 6, 60];

// let max = Math.max(...inputarr);
// console.log(max);
// let arr = new Array(max + 1).fill(0);

// for (let i = 0; i < inputarr.length; i++) {
//   arr[inputarr[i]]++;
// }
// //size increae with this

// let map = new Map();
// for (let i = 0; i < arr.length; i++) {
//   if (map.has(arr[i])) {
//     map.set(arr[i], map.get(arr[i]) + 1);
//   } else {
//     map.set(arr[i], 1);
//   }
// }
// console.log(map);

// let hash = new Array(10).fill(0);
// let arr = [4, 5, 6, 7, 7, 7, 7, 8, 8];
// for (let i = 0; i < arr.length; i++) {
//   hash[arr[i]]++;
// }
// console.log(hash[8]);

// let hash = new Array(26).fill(0);
// let str = "aaabbbcccdddeeefffffffghghik";
// for (let i = 0; i < str.length; i++) {
//   hash[str.charCodeAt(i) - 97]++;
// }

// console.log(hash["a".charCodeAt(0) - 97]); // 1
// console.log(hash["b".charCodeAt(0) - 97]); // 2
// console.log(hash["c".charCodeAt(0) - 97]); // 3

let arr = "hellohowareyou";
console.log(Array.from(arr[9]));
