// // STRING MANIPULATION FUNCTION
// function reverseString(str){
//     return str.split("").reverse().join("")
// }
// console.log(reverseString("hello"))

// function countCharacter(str){
//     return str.length
// }
// console.log(countCharacter("Javascript"))

// function capitalizeWords(sentence) {
//   let words = sentence.split(" ");

//   let capitalized = words.map(function(word) {
//     return word.charAt(0).toUpperCase() + word.slice(1);
//   });

//   return capitalized.join(" ");
// }

// console.log(capitalizeWords("i love javascript"));

// // ARRAY FUNCTION
// function findMax(arr) {
//   return Math.max(...arr);
// }

// function findMin(arr) {
//   return Math.min(...arr);
// }

// console.log(findMax([3, 7, 2, 9]));
// console.log(findMin([3, 7, 2, 9]));

// function sumArray(arr){
//     let sum = 0

//     for(let i = 0;i < sumArray.length;i++){
//         sum += arr[i]
//     }
//     return sum
// }
// console.log(sumArray([1, 2, 3, 6, 5, 4]))

// function filterArray(numbers){
//     let filtered = []

//     for(let i = 0;i < numbers.length;i++){
//         if(numbers[i] >= 10){
//             filtered.push(numbers[i])
//         }
//     }
//     return filtered
// }
// console.log(filterArray([2, 3, 41, 1, 16, 12, 7]))

// // MATHMATICAL FUNCTION
// function factorial(number){
//     let result = 1

//     for(let i = 1;i <= number;i++){
//         result = result * i
//     }
//     return result
// }
// console.log(factorial(5))

// function isPrime(number){
//     if(number < 2){
//         return false
//     }
//     for(let i = 2;i < number;i++){
//         if(number % i ===0){
//             return false
//         }
//     }
//     return true
// }
// console.log(isPrime(5))

// function fibonacci(terms) {

//   let sequence = [0, 1];

//   for (let i = 2; i < terms; i++) {

//     let nextNumber =
//       sequence[i - 1] + sequence[i - 2];
//          sequence.push(nextNumber);
//   }
//   return sequence;
// }
// console.log(fibonacci(6));