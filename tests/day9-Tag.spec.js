

import{ test , expect} from "@playwright/test"

test ("Test 1" , {tag : "@smoke"}, async () => {
   console.log("Smoke")
})

test ("Test 2" , {tag : "@sanity"}, async () => {
   console.log("Sanity")
})

test ("Test 3" , {tag : "@reg"}, async () => {
   console.log("Reg")
})


test ("Test 4" , {tag : "@smoke@sanity"}, async () => {
   console.log("smoke and sanity")
})

test ("Test 5" , {tag : "@sanity@reg"}, async () => {
   console.log("sanity and reg")
})

test ("Test 6" , {tag : "@smoke@reg"}, async () => {
   console.log("Smoke and Reg")
})


//Notes:-

/*
npx playwright test day9-Tag.spec.js --grep "@smoke"  ---> Take out All Smoke in tests

npx playwright test day9-Tag.spec.js --grep "@smoke" --grep-invert "@sanity --->  Sanity Skipped, Only All smoke display

npx playwright test day9-Tag.spec.js --grep "Test 4 | Test 2" ---> Run & display both 2 & 4 test satisfied

*/