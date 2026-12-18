# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db\database-connection.spec.js >> CRUD Opertaions
- Location: tests\db\database-connection.spec.js:8:5

# Error details

```
Error: Unknown column 'id' in 'where clause'
```

# Test source

```ts
  1  | 
  2  | 
  3  | import {test , expect} from "@playwright/test"
  4  | 
  5  | import { getConnectionDb } from "../../utils/db"    
  6  | 
  7  | 
  8  | test("CRUD Opertaions" , async ()=>{
  9  | 
  10 |     const connectDB = await getConnectionDb();        
  11 | 
  12 |    // CREATE TABLE
  13 |     // await connectDB.execute(`Create Table Students
  14 |     //                         ( Std_ID int primary key auto_increment,
  15 |     //                         Std_Name varchar(50) not null,
  16 |     //                         Std_phn varchar(15) not null,
  17 |     //                         Std_City varchar(50) not null )`)
  18 | 
  19 | 
  20 |     //     //INSERT DATA                                                              //ID auto_increment
  21 |     //    await connectDB.execute(`INSERT INTO Students(Std_Name , Std_phn , Std_City )   
  22 |     //     VALUES ('Karthi', "123456789", "Villupuram"), ('Hari', "654895278", "Pondicherry"), 
  23 |     //     ('Madhavan', "7539514682", "Chennai"), ('AadiDev', "78635412", "Komarapalayam") ` )
  24 | 
  25 |     //     //READ
  26 |     //    const data = await connectDB.execute(`SELECT * FROM Students`)
  27 |     //    console.log(data)
  28 | 
  29 |     //     //UPDATE
  30 |     // await connectDB.execute(`UPDATE Students SET Std_Name="Vishnu"
  31 |     //          where  Std_Name="Hari"`)
  32 | 
  33 |     //     //truncate
  34 |     //  await connectDB.execute(`truncate TABLE Students`)
  35 | 
  36 |     //DELETE
> 37 |     await connectDB.execute(`DELETE from Students Where id= 2 `)
     |                     ^ Error: Unknown column 'id' in 'where clause'
  38 | 
  39 | })
```