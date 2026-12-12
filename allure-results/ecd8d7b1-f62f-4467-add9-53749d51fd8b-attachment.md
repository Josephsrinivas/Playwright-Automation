# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\API-Tesing.spec.js >> Login with User Data & Authorization User
- Location: tests\api\API-Tesing.spec.js:25:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 401
```

# Test source

```ts
  1  | 
  2  | 
  3  | import {test, expect, request} from "@playwright/test"  // Request here Applied means - it called as Library
  4  |  
  5  | const {api_EndPoint} = require("../../utils/endPoint")  // another way to import using JS library
  6  | 
  7  | 
  8  | 
  9  | test ("Get All User Datas" , async ({}) => {     // {Request} here means - fixture for API Testing 
  10 | 
  11 |     const apiRequest = await request.newContext()
  12 | 
  13 |     const getResponse = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAllUser)  
  14 | 
  15 |     const getjsonBody = await getResponse.json()   // .json --> get reponse print to json format
  16 |     console.log(getjsonBody)
  17 | 
  18 |     expect(getResponse.status()).toBe(200)    // check resonse status & toBe value is true. 
  19 | } )
  20 | 
  21 | console.log("*************************************")
  22 | 
  23 | let token
  24 | 
  25 | test.only("Login with User Data & Authorization User" , async ({}) => {
  26 |   
  27 |     const apiRequest = await request.newContext()
  28 | 
  29 |     const postResponse = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.login , {
  30 |    
  31 |          data : 
  32 |          {
  33 |             "username" : process.env.API_USERNAME , 
  34 |             "password" : process.env.API_PASSWORD
  35 |          },
  36 | 
  37 |          headers :
  38 |          {
  39 |              "Content-Type" : "application/json"
  40 |          }
  41 |     })
  42 | 
  43 |     const postjonBody = await postResponse.json()
  44 |       console.log(postjonBody)
  45 | 
  46 |     expect(postResponse.status()).toBe(200)
  47 |  
  48 | 
  49 | console.log("--------=========---------")
  50 | 
  51 |    
  52 |  const authUserResponse = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAuthUSer , {
  53 |      
  54 |     headers : 
  55 |      {
  56 |         "Content-Type"  : "application/json" ,
  57 |         "Authorization" : `Bearer ${token}`
  58 |      }
  59 |    })
  60 | 
  61 | 
  62 |    const authjsonBody = await authUserResponse.json()
  63 |      console.log(authjsonBody)
  64 | 
> 65 |     expect(authUserResponse.status()).toBe(200)
     |                                       ^ Error: expect(received).toBe(expected) // Object.is equality
  66 |   
  67 | })
  68 | 
  69 | 
  70 | 
  71 | 
  72 | 
  73 | 
  74 | 
  75 | 
  76 | // Notes:
  77 | // API request context its the same ONly method for API for request
  78 | //process.env.API_BASEURL + api_EndPoint.getAllUser -- call Url in qa.env file  
  79 | //                                                               + retrive utils Endpoint using method 
```