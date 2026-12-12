


import { test, expect } from '@playwright/test'

test.only ("Test 1" , async () => {      
    console.log("Only")                    // Only this test will Run
})

test.skip ("Test 2" , async () => {
    console.log("Skip")                   // only this test is Skipped
})

test.fail ("Test 3" , async () => {
    expect(2).toBe(1)
    console.log("fail")                  // its Not in use, but it perform opposite action pass test is fail & fail test is pass 
})

test.fixme ("Test 4" , async () => {
    console.log("Fix me")               // its also Skiped, its has some issue or bug to fix in future
})

test.slow ("Test 5" , async () => {
    console.log("Slow")               // it extended wait time for 90s as default, to wait one full test 
})

test("Test 6" , async () => {
    test.setTimeout(12 * 10000)      // wait for 120s
    comsole.log("Set Timeout")
})