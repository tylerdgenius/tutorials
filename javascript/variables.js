// Variables are basically containers for values

// let, var, const

// let and var describe variables that are mutable

// Mutable variables are variables that can change over time 

"use strict";

// let name; // Declaration
// var age; // Declaration

// console.log({age, name})

// age = 10
// name = "Hello"

// console.log({age, name})

// const address = "Some place in time"

// console.log({address})

// name = "Another place in time"
// age = 20

// console.log({age, name})

// {
//     var someAge = "time"
// }

// console.log({someAge})

// const addresses = {
//     street: "No. street name"
// }

// console.log({street: addresses.street})

// addresses.street = "New street"

// console.log({street: addresses.street})

const addressLocations = [1,2,5,6]

console.log({addressLocations})

addressLocations[0] = "Hello"

console.log({addressLocations})