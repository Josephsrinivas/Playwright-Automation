

import {test , expect} from "@playwright/test"

import { getConnectionDb } from "../../utils/db"        // Here import {asyn function method name in db.js} our assumtion name


test("CRUD Opertaions" , async ()=>{     

    const connectDB = await getConnectionDb();          // Again call import {asyn function method name} to Connect DB

   // CREATE TABLE
    await connectDB.execute(`Create Table Students
                            ( Std_ID int primary key auto_increment,
                            Std_Name varchar(50) not null,
                            Std_phn varchar(15) not null,
                            Std_City varchar(50) not null )`)


    // INSERT DATA...                                                             //ID auto_increment
       await connectDB.execute(`INSERT INTO Students(Std_Name , Std_phn , Std_City )   
        VALUES ('Karthi', "123456789", "Villupuram"), ('Hari', "654895278", "Pondicherry"), 
        ('Madhavan', "7539514682", "Chennai"), ('AadiDev', "78635412", "Komarapalayam") ` )

    // READ... Get all records from table 
       const data = await connectDB.execute(`SELECT * FROM Students`)
       console.log(data)

    // UPDATE...
    await connectDB.execute(`UPDATE Students SET Std_Name="Vishnu"
             where  Std_Name="Hari"`)

    // TRUNCATE... Delete All Records but keep only Table structure.
      await connectDB.execute(`truncate TABLE Students`)

    // DELETE... If want to delete specific record.
    await connectDB.execute(`DELETE from Students Where Std_ID = 2 `)

})