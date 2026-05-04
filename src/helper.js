function genTicket(n) {
  let arr = new Array(n);
  for (let i = 0; i < n; i++) {
    arr[i] = Math.floor(Math.random() * 10);
  }
  return arr;
}

function sum(arr) {
    return arr.reduce((sum , curr)=>sum+curr,0);
}

export { genTicket,sum };
// This module provides utility functions for generating a lottery ticket and calculating the sum of an array
// genTicket(n) generates an array of n random numbers between 0 and 9
// sum(arr) calculates the sum of the numbers in the provided array
// These functions are used in the Lottery component to create tickets and determine winning conditions