# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\API-Tesing.spec.js >> Add New User Data
- Location: tests\api\API-Tesing.spec.js:75:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 400
```

# Test source

```ts
  1   | 
  2   | 
  3   | import {test, expect, request} from "@playwright/test"  // Request here Applied means - it called as Library
  4   |  
  5   | const {api_EndPoint, api_addUser} = require("../../utils/endPoint")  // another way to import using JS library
  6   | 
  7   | 
  8   | 
  9   | test ("Get All User Datas" , async ({}) => {     // {Request} here means - fixture for API Testing 
  10  | 
  11  |     const apiRequest = await request.newContext()
  12  | 
  13  |     const getResponse = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAllUser)  
  14  | 
  15  |     const getjsonBody = await getResponse.json()   // .json --> get reponse print to json format
  16  |     console.log(getjsonBody)
  17  | 
  18  |     expect(getResponse.status()).toBe(200)    // check resonse status & toBe value is true. 
  19  | } )
  20  | 
  21  | //console.log("*****************************************************************************")
  22  | 
  23  | let token
  24  | 
  25  | test("Login with User Data & Authorization User" , async ({}) => {
  26  |   
  27  |     const apiRequest = await request.newContext()
  28  | 
  29  |     const postResponse = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.login , {
  30  |    
  31  |          data : 
  32  |          {
  33  |             "username" : process.env.API_USERNAME , 
  34  |             "password" : process.env.API_PASSWORD
  35  |          },
  36  | 
  37  |          headers :
  38  |          {
  39  |              "Content-Type" : "application/json"
  40  |          }
  41  |     })
  42  | 
  43  |     const postjonBody = await postResponse.json()
  44  |       console.log(postjonBody)
  45  | 
  46  |     expect(postResponse.status()).toBe(200)
  47  | 
  48  |     token = await postjonBody.accessToken
  49  |  
  50  | 
  51  | console.log("--------=========---------")
  52  | 
  53  |    
  54  |  const authUserResponse = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAuthUSer , {
  55  |      
  56  |     headers : 
  57  |      {
  58  |         "Content-Type"  : "application/json" ,
  59  |         "Authorization" : `Bearer ${token}`
  60  |      }
  61  |    })
  62  | 
  63  | 
  64  |    const authjsonBody = await authUserResponse.json()
  65  |      console.log(authjsonBody)
  66  | 
  67  |     expect(authUserResponse.status()).toBe(200)
  68  |   
  69  | })
  70  | 
  71  | 
  72  | //console.log("*****************************************************************************")
  73  | 
  74  | 
  75  | test.only("Add New User Data" , async ({}) => {  
  76  | 
  77  |   const apiRequest = await request.newContext()
  78  | 
  79  |   const addUserResponse = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.addUser, {
  80  | 
  81  |        data : 
  82  |          {
  83  |             "firstName" : api_addUser.firstName , 
  84  |             "lastName" : api_addUser.lastName ,
  85  |             "age"      : api_addUser.age 
  86  |          },
  87  | 
  88  |          headers :
  89  |          {
  90  |              "Content-Type" : "application/json"
  91  |          }
  92  | 
  93  | 
  94  |   })
  95  | 
  96  |   const addjsonBody = await addUserResponse.json()
  97  |   console.log(addjsonBody)
  98  | 
> 99  |   expect(addUserResponse.status()).toBe(200)
      |                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  100 | 
  101 | 
  102 | 
  103 | 
  104 | 
  105 | 
  106 | 
  107 | 
  108 | 
  109 | 
  110 | })
  111 | 
  112 | 
  113 | 
  114 | 
  115 | 
  116 | 
  117 | // Notes:
  118 | // API request context its the same ONly method for API for request
  119 | //process.env.API_BASEURL + api_EndPoint.getAllUser -- call Url in qa.env file  
  120 | //                                                               + retrive utils Endpoint using method 
```