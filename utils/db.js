
                                           // Here Assign MySql table Connections Credentials
import mysql from "mysql2/promise"

export async function  getConnectionDb() {          // Assumtion name by Our Wish

 return await mysql.createConnection({             // In-built method used by -- return data panna poren 
        host : 'localhost' , 
        user : 'root' ,                            //Here All property Datas are inbuilt expect password
        password : 'immanuvel' ,                  // Password only Our Wish, but remian all details provided by company
        database : 'pratice',                     // Our DB Name in MySql
        port : 3306
    })

}