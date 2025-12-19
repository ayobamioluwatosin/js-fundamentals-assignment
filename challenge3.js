// challenges3.js - Even or Odd Checker

// variables to count even and odd numbers
let evenCount =0;
let OddCount = 0;

// loop from 1 to 20 (inclusive)
for (let number =1; number <= 20 number++){
    // check if the numbers is even or odd using modulus operator
    if (number % 2 === 0) {
        // Even number
        console.log(${number} is even);
        evenCount+++
    } else {
        //Odd number
        console.log(${number} is odd);
        OddCount+++
    }
}

console log(\nsummary: Even numbers: ${evenCount} Odd numbers: ${OddCount});