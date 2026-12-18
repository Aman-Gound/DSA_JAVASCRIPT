//reverse number
// let n = 4231111;
// let rev = 0;
// while (n > 0) {
//   let digit = n % 10; //extract last digit
//   rev = rev * 10 + digit;
//   n = Math.floor(n / 10);
// }
// console.log(rev);

//count digit
// let num = 45454545;
// let count = 0;
// while (num > 0) {
//   count++;
//   num = Math.floor(Number / 10);
// }
// console.log(count);

//count number of odd digit in a number
// let n = 3434567812345;
// let count = 0;
// while (n > 0) {
//   let digit = n % 10;
//   if (digit % 2 != 0) {
//     count++;
//   }
//   n = Math.floor(n / 10);
// }
// console.log(count);

//check palindrom number
// let n = 121;
// let xcopy = n;
// let rev = 0;
// while (n > 0) {
//   let digit = n % 10;
//   rev = rev * 10 + digit;
//   n = Math.floor(n / 10);
// }
// if (xcopy == rev) console.log(true);
// else console.log(false);

//factorial of given number
// let n = 5;
// function fact(n) {
//   if (n == 0) return 1;
//   return n * fact(n - 1);
// }
// let val = fact(n);
// console.log(val);

//armstrong number
// let n = 153;
// let xcopy = n;
// let sum = 0;
// while (n > 0) {
//   let digit = n % 10;
//   sum = sum + Math.pow(digit, 3);
//   n = Math.floor(n / 10);
// }
// if (xcopy == sum) console.log("true");
// else console.log("false");

//perfect number
// let n = 28;
// let xcopy = n;
// let sum = 0;
// for (let i = 0; i < n; i++) {
//   if (n % i == 0) {
//     sum = sum + i;
//   }
// }
// if (xcopy == sum) console.log("true");
// else console.log("false");

//check if the number is prime
// let n = 89;
// let count = 0;
// for (let i = 1; i <= Math.sqrt(n); i++) {
//   if (n % i == 0) {
//     count++;
//     if (n / i != i) {
//       count++;
//     }
//   }
// }
// if (count == 2) {
//   console.log("true");
// } else console.log("false");

//gcd
// let n = 16;
// let n2 = 20;
// let gcd = 0;
// for (let i = Math.min(n, n2); i >= 1; i--) {
//   if (n % i == 0 && n2 % i == 0) {
//     gcd = i;
//     break;
//   }
// }
// console.log(gcd);

//another approach
let n = 34;
let n2 = 45;
function naa() {
  while (n > 0 && n2 > 0) {
    if (n > n2) n = n % n2;
    else n2 = n2 % n;
  }
  return n === 0 ? n2 : n;
}
let val = naa();
console.log(val);
