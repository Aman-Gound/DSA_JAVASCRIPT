//gcd of a number
// let n1 = 20;
// let n2 = 40;
// let gcd = 0;
// // for (let i = 1; i <= n1; i++) {
// //   console.log(i);
// //   if (n1 % i == 0 && n2 % i == 0) {
// //     gcd = i;
// //   }
// // }
// // console.log(gcd);
// for (let i = Math.min(n1, n2); i >= 1; i--) {
//   if (n1 % i == 0 && n2 % i == 0) {
//     gcd = i;
//     break;
//   }
// }
// console.log(gcd);

function find(n1, n2) {
  while (n1 > 0 && n2 > 0) {
    if (n1 > n2) n1 % n2;
    else n2 % n1;
    if (n1 == 0) return n2;
    else return n1;
  }
}
find(20, 40);
console.log(find(20, 40));
