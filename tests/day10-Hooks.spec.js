

import {test} from "@playwright/test"

test("Test 1", async () => {                 // name of this line -- test case
    console.log('Login')
})

test("Test 2", async () => {
    console.log('Search')
})

test("Test 3", async () => {
    console.log('Add To Cart')
})

test("Test 4", async () => {
    console.log('Checkout')
})


                                   //Hooks doesnot have Title
test.beforeAll( async ({browser}) => {        
    console.log("Before All")
})

test.beforeEach( async ({browser}) => {        
    console.log("Before Each")
})

test.afterAll( async ({browser}) => {        
    console.log("After All")
})

test.afterEach( async ({browser}) => {        
    console.log("After Each")
})


// Notes:-
//      Data Driven -- Mostly used in Hooks & Grouping Concept.
//        4 Functionality we used are,
// Valid , Invalid , Edge , Special Character.(And what concept use din different way of approch we used Grouping concept
