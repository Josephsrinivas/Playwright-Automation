

import {test, expect, request} from "@playwright/test"                // "Request" here Applied means - it called as Library
 
const {api_EndPoint, api_addUser} = require("../../utils/endPoint")  // another way to import using JS library., normal prev is import{}.



test ("Get All User Datas" , async ({}) => {               // {Request} inside {} here means - fixture for API Testing 

    const apiRequest = await request.newContext()         // its a only method used API

    const getResponse = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAllUser)  

    const getjsonBody = await getResponse.json()         // .json --> get reponse print to json format
    console.log(getjsonBody)

    expect(getResponse.status()).toBe(200)              // check resonse status & toBe value is true. 
} )

//console.log("*****************************************************************************")

let token      // Global Varaible created outside Test, it access all lines {inside block} & Outside block{}

test("Login with User Data & Authorization User" , async ({}) => {
  
    const apiRequest = await request.newContext()

    const postResponse = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.login , {
   
         data : 
         {
            "username" : process.env.API_USERNAME , 
            "password" : process.env.API_PASSWORD
         },

         headers :
         {
             "Content-Type" : "application/json"
         }
    })

    const postjonBody = await postResponse.json()
      console.log(postjonBody)

    expect(postResponse.status()).toBe(200)

    token = await postjonBody.accessToken   // call global varaible, for token response Save 
 

console.log("--------=========---------")

   
 const authUserResponse = await apiRequest.get(process.env.API_BASEURL + api_EndPoint.getAuthUSer , {
     
    headers : 
     {
        "Content-Type"  : "application/json" ,
        "Authorization" : `Bearer ${token}`
     }
   })


   const authjsonBody = await authUserResponse.json()
     console.log(authjsonBody)

    expect(authUserResponse.status()).toBe(200)
  
})


//console.log("*****************************************************************************")


test("Add New User Data" , async ({}) => {  

  const apiRequest = await request.newContext()

  const addUserResponse = await apiRequest.post(process.env.API_BASEURL + api_EndPoint.addUser, {

       data : 
         {
            "firstName" : api_addUser.firstName , 
            "lastName" : api_addUser.lastName ,
            "age"      : api_addUser.age ,
            username   : api_addUser.username,           // Indivual for User Id
            password   : api_addUser.password
         },

         headers :
         {
             "Content-Type" : "application/json"
         }
  })

  const addjsonBody = await addUserResponse.json()
  console.log(addjsonBody)

  expect(addUserResponse.status()).toBe(201)

})


//console.log("*****************************************************************************")

test("Update User Data" , async ({}) => {  

  const apiRequest = await request.newContext()

  const updateUserResponse = await apiRequest.put(process.env.API_BASEURL + api_EndPoint.updateUser + 5 , {

       data : 
         {
            "firstName" : api_addUser.firstName , 
            "lastName" : api_addUser.lastName ,
            "age"      : api_addUser.age ,
         },

         headers :
         {
             "Content-Type" : "application/json"
         }
  })

  const updatejsonBody = await updateUserResponse.json()
  console.log(updatejsonBody)

  expect(updateUserResponse.status()).toBe(200)
  
})

//console.log("*****************************************************************************")


test.only("Delete User Data" , async ({}) => {  

  const apiRequest = await request.newContext()

  const deleteUserResponse = await apiRequest.delete(process.env.API_BASEURL + api_EndPoint.deleteUser + 5)

  const deletejsonBody = await deleteUserResponse.json()
  console.log(deletejsonBody)

  expect(deleteUserResponse.status()).toBe(200)
  
})

///////////////////////////////////////////////////////////////////////////////////////////

// Notes:
// API request context its the same ONly method for API for request
//process.env.API_BASEURL + api_EndPoint.getAllUser -- call Url in qa.env file  
//                                                               + fetch utils Endpoint using method 

// Standard userid /Pasword == used by company owner client Id /Passowrd , its used AWS encrypted data
//it not affect the general login users id /password data