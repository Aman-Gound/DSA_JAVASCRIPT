// for (let i = 0; i < 4; i++) {
//   let row = "";
//   for (let j = 0; j < 4; j++) {
//     row = row + "*";
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j < n - i; j++) {
//     row = row + "*";
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j < i + 1; j++) {
//     row = row + "*";
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let row = " ";
//   for (let j = 1; j <= i; j++) {
//     row = row + j;
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let row = " ";
//   for (let j = 1; j <= i; j++) {
//     row = row + i;
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 1; i <= n; i++) {
//   let row = " ";
//   for (let j = 1; j <= n - i + 1; j++) {
//     row = row + j;
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 0; i < n; i++) {
//   let row = " ";
//   for (let j = 0; j < n - i - 1; j++) {
//     row = row + " ";
//   }

//   for (let j = 0; j < 2 * i + 1; j++) {
//     row = row + "*";
//   }

//   for (let j = 0; j < n - i - 1; j++) {
//     row = row + " ";
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j < i; j++) {
//     row = row + " ";
//   }

//   for (let j = 0; j < 2 * n - (2 * i + 1); j++) {
//     row = row + "*";
//   }

//   for (let j = 0; j < i; j++) {
//     row = row + " ";
//   }
//   console.log(row);
// }

// let n = 5;
// for (let i = 1; i < 2 * n - 1; i++) {
//   let row = "";
//   let stars = i + 1;
//   if (i >= 5) {
//     stars = 2 * n - i;
//   }
//   for (let j = 1; j < stars; j++) {
//     row = row + "*";
//   }
//   console.log(row);
// }

// let n = 5;
// let start = 1;
// for (let i = 1; i <= n; i++) {
//   let row = "";

//   if (i % 2 == 0) {
//     start = 0;
//   } else {
//     start = 1;
//   }
//   for (let j = 1; j <= i; j++) {
//     row = row + start;
//     start = 1 - start;
//   }
//   console.log(row);
// }

// let n = 4;

// for (let i = 1; i <= n; i++) {
//   let row = "";
//   let space = 2 * n - 2 * i;
//   for (let j = 1; j <= i; j++) {
//     row = row + j;
//   }
//   for (let j = 1; j <= space; j++) {
//     row = row + " ";
//   }

//   for (let j = i; j >= 1; j--) {
//     row = row + j;
//   }
//   console.log(row);
//   space = space - 2;
// }

// let n = 5;
// let count = 1;
// for (let i = 1; i <= n; i++) {
//   let row = " ";
//   for (let j = 1; j <= i; j++) {
//     row = row + count + " ";
//     count++;
//   }
//   console.log(row);
// }

// let n = 5;
// let start = "A";

// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j <= i; j++) {
//     row = row + String.fromCharCode(start.charCodeAt(0) + j);
//   }
//   console.log(row);
// }

// let n = 5;
// let start = "A";
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j < n - i; j++) {
//     row = row + String.fromCharCode(start.charCodeAt(0) + j);
//   }
//   console.log(row);
// }

// let n = 5;
// let start = "A";
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j <= i; j++) {
//     row = row + String.fromCharCode(start.charCodeAt(0) + i);
//   }
//   console.log(row);
// }

//let n = 4;
// let start = "A";
// for (let i = 0; i < n; i++) {
//   let row = "";
//   //space
//   for (let j = 0; j < n - i - 1; j++) {
//     row = row + " ";
//   }

//   //starts
//   let breakpoint = Math.floor((2 * i + 1) / 2);
//   let count = 0;
//   for (let j = 0; j < 2 * i + 1; j++) {
//     if (j < breakpoint) count++;
//     else count--;
//     row = row + String.fromCharCode(start.charCodeAt(0) + count);
//   }

//   //space
//   for (let j = 0; j < n - i - 1; j++) {
//     row = row + " ";
//   }
//   console.log(row);
// }

// let n = 5;
// let start = "A";

// for (let i = 0; i < n; i++) {
//   let row = "";

//   // Spaces
//   for (let j = 0; j < n - i - 1; j++) {
//     row = row + " ";
//   }

//   // Characters
//   let breakpoint = Math.floor((2 * i + 1) / 2);
//   let count = 0;

//   for (let j = 0; j < 2 * i + 1; j++) {
//     row = row + String.fromCharCode(start.charCodeAt(0) + count);

//     if (j < breakpoint) count++;
//     else count--;
//   }

//   // Spaces
//   for (let j = 0; j < n - i - 1; j++) {
//     row = row + " ";
//   }

//   console.log(row);
// }

// let n = 5;
// let start = "E";
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = i; j >= 0; j--) {
//     row = row + String.fromCharCode(start.charCodeAt(0) - j);
//   }
//   console.log(row);
// }

// let n = 5;
// let space = 0;
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j < n - i; j++) {
//     row = row + "*";
//   }
//   for (let j = 0; j < space; j++) {
//     row = row + " ";
//   }
//   for (let j = 0; j < n - i; j++) {
//     row = row + "*";
//   }
//   console.log(row);
//   space = space + 2;
// }

// let n = 5;
// for (let i = 0; i < n; i++) {
//   let row = "";
//   for (let j = 0; j < n; j++) {
//     if (i == 0 || j == 0 || i == n - 1 || j == n - 1) {
//       row = row + "*";
//     } else {
//       row = row + " ";
//     }
//   }
//   console.log(row);
// }

// let num = 456789;
// let count = Math.floor(Math.log10(num) + 1);
// console.log(count);

//count digit
//reverse number
//check palindrome
// let n = 36;
// let count = [];
// function cc() {
//   for (let i = 0; i < n; i++) {
//     if (n % i == 0) {
//       count.push(i);
//     }
//   }
//   return count;
// }
// console.log(cc(n));

// let n = 36;
// console.log(Math.sqrt(n));
// let arr = [];
// for (let i = 1; i <= Math.sqrt(n); i++) {
//   if (n % i == 0) {
//     arr.push(i);

//     if (n / i != i) {
//       arr.push(n / i);
//     }
//   }
// }
// console.log(arr);
